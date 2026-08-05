import connectDB from "../../../database/connectDB";
import { v2 as cloudinary } from 'cloudinary';
import News from "../../../model/News";
import { NextRequest, NextResponse } from "next/server";
import dns from "node:dns";

dns.setDefaultResultOrder('ipv4first');

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});


export async function GET(req) {
    try {
        // Fetch usage analytics from Cloudinary
        const usage = await new Promise((resolve, reject) => {
            cloudinary.api.usage((error, result) => {
                if (error) reject(error);
                else resolve(result);
            });
        });

        // Return key metrics to your admin frontend
        return NextResponse.json({
            storage: {
                usedBytes: usage.storage.usage,
                limitBytes: usage.storage.limit,
                usedPercent: usage.storage.used_percent,
            },
            bandwidth: {
                usedBytes: usage.bandwidth.usage,
                limitBytes: usage.bandwidth.limit,
                usedPercent: usage.bandwidth.used_percent,
            }
        });
    } catch (error) {
        console.error('Cloudinary Analytics Error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}