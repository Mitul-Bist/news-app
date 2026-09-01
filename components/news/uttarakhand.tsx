import NewsElementHorizontal from "./newsHorizontal";
import NewsElement from "./NewsElement";
import Link from "next/link";
import { useState, useEffect } from "react";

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

export default function UKsection( {news} : newsProps) {
        // fContent -> featured news Content
        const [fContent, setFContent] = useState("");
    
        useEffect(() => {
            async function getFeatured() {
                if(!news) return;
    
                const searchParams = new URLSearchParams({
                    id : news[9]._id,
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
        <div className="mt-4 ">
            <div className="ml-5 text-2xl font-semibold">Uttarakhand</div>
            <div className="mx-5 h-0.5 bg-amber-500"></div>
            <div className="flex flex-row w-full aspect-3/1">
                <div className="w-1/2 ml-2">
                    {/* <NewsElement
                        image="/news_img/ukraine.jpg"
                        title="Ukraine ship attacked" /> */}
                    <Link href={`/news/${news[9]?.slug}`} className="w-full mt-1 py-4 px-5 flex flex-col justify-start items-center">
                        <img className="w-full aspect-8/4 shrink-0 object-cover" src={news[9]?.imageURL} alt="" />
                        <h1 className="text-2xl font-semibold">{news[9]?.title}</h1>
                        <p className=" text-slate-700 line-clamp-4">
                            {fContent}
                        </p>
                    </Link>
                </div>

                <div className="w-1/2 h-full flex flex-col mt-5">
                    <div className="ml-2 w-full">
                        <NewsElementHorizontal
                            image={news[10]?.imageURL}
                            title={news[10]?.title} 
                            id={news[10]?._id}
                            slug={news[10]?.slug}
                        />
                    </div>
                    <div className="ml-2 mt-2 w-full">
                        <NewsElementHorizontal
                            image={news[11]?.imageURL}
                            title={news[11]?.title} 
                            id={news[11]?._id}
                            slug={news[11]?.slug}
                        />
                    </div>
                    <div className="ml-2 mt-2 w-full">
                        <NewsElementHorizontal
                            image={news[12]?.imageURL}
                            title={news[12]?.title} 
                            id={news[12]?._id}
                            slug={news[12]?.slug}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}