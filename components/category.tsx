'use client'
import NewsElement from "./news/NewsElement";
import Featured from "./news/Featured";
import { useState, useEffect } from "react";

interface categoryProps {
    categoryName: string;
}

interface newsItem {
    _id: string;
    title: string;
    content: string[];
    category: string;
    imageURL: string;
    slug: string;
}

export default function Category({ categoryName }: categoryProps) {
    const [news,setNews] = useState<newsItem[]>([]);

    // GET NEWS ON INITIALIZATION 
      useEffect(() => {
        async function getNews(){
          const params = new URLSearchParams({
              limit : "10",
              category : categoryName.toLowerCase(),
              type : "category"
          })
          
          const response = await fetch(`/api/news?${params}`);
          const result = await response.json();
          if(response.ok){
            console.log(result);
            setNews(result.news);
          }
        }
        getNews();
      }, [])

    return (
        <div className="flex flex-col items-center">

            <h1 className="my-3 w-full text-center text-3xl font-semibold bg-amber-100">{categoryName}</h1>
            <div className="flex flex-col justify-center mt-3 w-5/6">

                <div className="flex flex-row ">
                    <Featured
                        image={news[0]?.imageURL}
                        title={news[0]?.title}
                        content={news[0]?.content[0]}
                        id={news[0]?._id}
                        slug={news[0]?.slug}
                    />

                    {/* COL 1 */}
                    <div className="ml-1 w-1/2">
                        <div className="text-2xl px-5 font-semibold"></div>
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
                        <div className="text-2xl px-5 font-semibold"></div>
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

                </div>


                <div className="mt-4 ">
                    <div className="ml-5 text-2xl font-semibold">Top Stories</div>
                    <div className="mx-5 h-0.5 bg-amber-500"></div>
                    <div className="flex flex-row">
                        <div className="ml-2">
                            <NewsElement
                                image={news[5]?.imageURL}
                                title={news[5]?.title}
                                id={news[5]?._id}
                                slug={news[5]?.slug} />
                        </div>
                        <div className="ml-2">
                            <NewsElement
                                image={news[6]?.imageURL}
                                title={news[6]?.title}
                                id={news[6]?._id}
                                slug={news[6]?.slug} />
                        </div>
                        <div className="ml-2">
                            <NewsElement
                                image={news[7]?.imageURL}
                                title={news[7]?.title}
                                id={news[7]?._id}
                                slug={news[7]?.slug} />
                        </div>
                        <div className="ml-2">
                            <NewsElement
                                image={news[0]?.imageURL}
                                title={news[0]?.title}
                                id={news[0]?._id}
                                slug={news[0]?.slug} />
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}