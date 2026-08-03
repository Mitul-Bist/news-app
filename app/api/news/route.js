import connectDB from "../../../database/connectDB";
import { v2 as cloudinary } from 'cloudinary';
import News from "../../../model/News";
import { NextResponse } from "next/server";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

export async function POST(req) {
    try {
        // Extract form data
        const formData = await req.formData();

        const title = formData.get("title");
        const content = formData.get("content");
        const category = formData.get("category");
        const file = formData.get("image");

        if (!title || !content || !category || !file) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            )
        }

        // make content array
        const contentList = content.split('\n').map((line) => line.trim()).filter((line) => line !== "");


        // convert to buffer - cloudinary upload method -> stream
        const bytes = await file.arrayBuffer();
        const imgBuffer = Buffer.from(bytes);


        // Upload img to cloud

        const cloudinaryResponse = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                {
                    folder: 'news_articles',
                    // Optional
                    transformation: [{ quality: 'auto', fetch_format: 'auto' }]
                },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            ).end(imgBuffer);
        });

        // Connect to mongodb
        await connectDB();


        // send news data + image url to monogodb
        const data = {
            title,
            content: contentList,
            category,
            imageURL: cloudinaryResponse.secure_url,
            imageID: cloudinaryResponse.public_id
        }

        const news = await News.create(data);

        if (!news) {
            throw new Error("validation error")
        }

        return NextResponse.json({ success: true, news: news }, { status: 201 })


    } catch (error) {
        console.error(error);
        return NextResponse.json({ msg: error.message }, { status: 500 })
    }
}

export async function GET(req) {
    await connectDB();

    const searchParams = req.nextUrl.searchParams;

    const category = searchParams.get("category");
    const limit = searchParams.get("limit");
    const id = searchParams.get("id");
    const type = searchParams.get("type");

    let news;

    if(type && type == "view-posts"){
        // Admin Side - view posts
        const page = Number(searchParams.get("page")) || 1;
        const skip = (page - 1) * limit;
        news = await News.find({}).sort({ createdAt: -1 }).skip(skip).limit(limit).select({title : 1, imageURL:1, _id:1, category : 1, createdAt : 1, updatedAt : 1}).lean();
    }
    else if(id && id !== ""){
        // Article page - find single news by ID
        news = await News.findById({ _id : id}).select({title : 1, content : 1, imageURL:1, _id:0}).lean();
    }
    else if (!category) {
        //  Home page
        news = await News.find({}).sort({ createdAt: -1 }).limit(limit).select({title : 1, content : 1, imageURL:1 , _id:1, category : 1}).lean();
    }
    else {
        // Category page
        news = await News.find({ category : category}).sort({ createdAt: -1 }).limit(limit).select({title : 1, content : 1, imageURL:1 , _id:1}).lean();
    }

    console.log(news);
    return NextResponse.json({ message: "get request succesful", news: news });
}
