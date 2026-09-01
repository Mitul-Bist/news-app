'use client'
import Header from "../header/Header";
import NewsElement from "./NewsElement";
import Featured from "./Featured";
import { useEffect, useState } from "react";

interface newsItem {
    _id: string;
    title: string;
    content: string[];
    category: string;
    imageURL: string;
    slug: string;
}

interface newsProps {
    news: newsItem[];
}

export default function HeroSection({ news }: newsProps) {
    // fContent -> featured news Content
    const [fContent, setFContent] = useState("");

    useEffect(() => {
        async function getFeatured() {
            if(!news[0]) return;

            const searchParams = new URLSearchParams({
                id : news[0]._id,
                type : "featured"
            })

            const response = await fetch(`/api/news?${searchParams}`);
            const result = await response.json();

            console.log(result)

            if(response.ok){
                setFContent(result.news.content[0]);
            }
        }

        getFeatured();
    },[news])

    return (
        <main className="mt-5 flex flex-row justify-center items-start">

            {/* FEATURED NEWS */}
            <Featured
                image={news[0]?.imageURL}
                title={news[0]?.title}
                content={fContent}
                id={news[0]?._id}
                slug={news[0]?.slug}
            />

            {/* COL 1 */}
            <div className="ml-1 w-1/2">
                <div className="text-2xl px-5 font-semibold">Latest</div>
                <div className="mx-5 w-18 h-1 bg-amber-500 rounded-sm"></div>
                <NewsElement
                    image={news[1]?.imageURL}
                    title={news[1]?.title}
                    id={news[1]?._id}
                    slug={news[1]?.slug}
                />
                <NewsElement
                    image={news[2]?.imageURL}
                    title={news[2]?.title}
                    id={news[2]?._id}
                    slug={news[2]?.slug}
                />
            </div>

            {/* COL 2 */}
            <div className="ml-1 w-1/2" >
                <div className="text-2xl px-5 font-semibold">India</div>
                <div className="mx-5 w-18 h-1 bg-amber-500 rounded-sm"></div>
                <NewsElement
                    image={news[3]?.imageURL}
                    title={news[3]?.title}
                    id={news[3]?._id}
                    slug={news[3]?.slug}
                />
                <NewsElement
                    image={news[4]?.imageURL}
                    title={news[4]?.title}
                    id={news[4]?._id}
                    slug={news[4]?.slug}
                />
            </div>

        </main>
    )
}