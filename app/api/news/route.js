import connectDB from "../../../database/connectDB";
import { v2 as cloudinary } from 'cloudinary';
import News from "../../../model/News";
import { NextRequest, NextResponse } from "next/server";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// POST REQUEST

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

// GET REQUEST

export async function GET(req) {
    await connectDB();

    const searchParams = req.nextUrl.searchParams;

    const category = searchParams.get("category");
    const limit = searchParams.get("limit");
    const id = searchParams.get("id");
    const slug = searchParams.get("slug");
    const type = searchParams.get("type");

    let news;
    let total;
    // Admin side - view posts
    // Admin side - update news
    // Article - single news
    // Home Page
    // Category Page

    if (type && type == "home") {
        //  Home page
        news = await News.find({})
            .sort({ createdAt: -1 })
            .limit(limit)
            .select({ title: 1, imageURL: 1, _id: 1, category: 1, slug : 1 })
            .lean();
    }
    if (type && type == "featured"){
        // Featured News Card
        news = await News.findById(id)
            .select({ title: 1, content: 1, imageURL: 1, _id: 1, category: 1, slug : 1})
            .lean();
    }
    else if (type && type == "update") {
        // Admin side - update news
        news = await News.findById({ _id: id })
            .select({ title: 1, content: 1, category: 1, imageURL: 1, imageID: 1, _id: 1 , slug : 1})
            .lean();
    }
    else if (type && type == "view-posts") {
        // Admin Side - view posts
        const page = Number(searchParams.get("page")) || 1;
        const skip = (page - 1) * limit;
        news = await News.find({})
            .sort({ createdAt: -1 })
            .skip(skip).limit(limit)
            .select({ title: 1, imageURL: 1, imageID : 1, _id: 1, category: 1, createdAt: 1, updatedAt: 1 , slug : 1 })
            .lean();

        total = await News.countDocuments({});
    }
    else if (type && type == "article") {
        // Article page - find single news by Slug
        news = await News.findOne({ slug : slug })
            .select({ title: 1, content: 1, imageURL: 1, _id: 0})
            .lean();
    }
    else if (type && type == "category") {
        // Category page
        news = await News.find({ category: category })
            .sort({ createdAt: -1 })
            .limit(limit).select({ title: 1, content: 1, imageURL: 1, _id: 1 , slug :  1})
            .lean();
    }

    console.log(news);
    return NextResponse.json({ message: "get request succesful", news: news , total : total});
}

// PATCH REQUEST

export async function PATCH(req) {
    try {
        // Extract form data
        const formData = await req.formData();

        const id = formData.get("id");
        const title = formData.get("title");
        const content = formData.get("content");
        const category = formData.get("category");
        const file = formData.get("image");
        const prevImageID = formData.get("prevImageID");
        const slug = formData.get("slug");

        // make content array
        let contentList;
        if (content) {
            contentList = content.split('\n').map((line) => line.trim()).filter((line) => line !== "");
        }

        let cloudinaryResponse;
        if (file && file.size > 0) {
            // convert to buffer - cloudinary upload method -> stream
            const bytes = await file.arrayBuffer();
            const imgBuffer = Buffer.from(bytes);


            // Upload new img to cloud

            cloudinaryResponse = await new Promise((resolve, reject) => {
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

            // delete old image from CDN
            if(prevImageID && prevImageID != ""){
                const cloudRes = await cloudinary.uploader.destroy(prevImageID, {
                invalidate: true, // Clears CDN cache
            });
            console.log("img deletion from CDN : ", cloudRes.result)
        }
        }

        // Connect to mongodb
        await connectDB();


        // UPDATED news data to mongo

        const news = await News.findById(id);

        if (news) {
            if (title && title !== "") news.title = title;
            if (content && content.size !== 0) news.content = contentList;
            if (category && category !== "") news.category = category;
            if (file && file.size > 0) {
                news.imageURL = cloudinaryResponse.secure_url,
                news.imageID = cloudinaryResponse.public_id
            }
            if (slug && slug !== "") news.slug = slug;

            await news.save();
        }
        else {
            throw new Error("News Object not Found");
        }

        return NextResponse.json({ success: true, news: news }, { status: 201 })


    } catch (error) {
        console.error(error);
        return NextResponse.json({ msg: error.message }, { status: 500 })
    }
}


// DELETE REQUEST 

export async function DELETE(req) {
    try {
        const searchParams = req.nextUrl.searchParams;
        const id = searchParams.get("id");
        const imageID = searchParams.get("imageID");
        
        if(!id || (id && id=="")){
            throw new Error("inavlid ID for delete request");
        }
        
        // Delete image from cloudinary 
        if(imageID && imageID != ""){
            const cloudRes = await cloudinary.uploader.destroy(imageID, {
                invalidate: true, // Clears CDN cache
            });
            console.log("img deletion from CDN : ", cloudRes.result)
        }
        
        // Delete record from MongoDB
        await connectDB();

        const deltedNews = await News.findByIdAndDelete(id);
        
        return NextResponse.json({ success: true, deletedNews: deltedNews }, { status: 200 })

    } catch (error) {
        console.error(error);
        return NextResponse.json({ msg: error.message }, { status: 500 })
    }
}