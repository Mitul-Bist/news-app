import connectDB from "../../../database/connectDB.js";
import { NextRequest, NextResponse } from "next/server";
import slugArr from "../../../data/slug-data";
import News from "../../../model/News.js";



// PATCH REQUEST

export async function PATCH() {
    try {
        // Connect to mongodb
        await connectDB();

        // UPDATED news data to mongo

        const news = await News.find({});

        if (news) {
            for(let i=0 ; i<30 ; i++){
                news[i].slug = slugArr[i]
                await news[i].save();
                console.log(news[i]);
            }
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

PATCH();