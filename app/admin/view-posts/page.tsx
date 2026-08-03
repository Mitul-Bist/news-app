'use client'
import AdminHeader from "@/components/admin/header"
import { useState, useEffect } from "react"

interface newsData {
    _id: string;
    title: string;
    category: string;
    imageURL: string;
    createdAt: string;
    updatedAt: string;
}

export default function View() {
    const [data, setData] = useState<newsData[]>([]);
    const [page, setPage] = useState(1);
    console.log("render");

    useEffect(() => {
        async function getNewsData() {
            const params = new URLSearchParams({
                limit: "10",
                page: page.toString(),
                type: "view-posts"
            })

            const response = await fetch(`/api/news?${params}`);
            const result = await response.json();
            if (response.ok) {
                console.log(result);
                setData(result.news);
                console.log(data);
            }
        }

        getNewsData();
    }, [page])

    function changePage(x : number){
        if(page + x > 0){
            setPage( prev => prev + x);
        }
    }

    return (
        <div className=" ">
            <AdminHeader />
            <div className="w-full flex flex-col items-center">
                <div>view posts</div>
                <div className="w-5/6 flex flex-row justify-center">
                    <div className="w-1/20 mx-2 border-2 border-amber-400">S.no</div>
                    <div className="w-6/20 mx-2 border-2 border-amber-400">title</div>
                    <div className="w-3/20 mx-2 border-2 border-amber-400">Category</div>
                    <div className="w-4/20 mx-2 border-2 border-amber-400">Image</div>
                    <div className="w-3/20 mx-2 border-2 border-amber-400">Date Created</div>
                    <div className="w-3/20 mx-2 border-2 border-amber-400">Last Modified</div>
                </div>

                {
                    data.map((news, i) => {
                        return (
                            <div className="w-5/6 flex flex-row justify-center">
                                <div className="w-1/20 mx-2">{i+1}</div>
                                <div className="w-6/20 mx-2">{news.title}</div>
                                <div className="w-3/20 mx-2">{news.category}</div>
                                <div className="w-4/20 mx-2">
                                    <img src={news.imageURL} className="w-1/2 object-cover aspect-square"/>
                                </div>
                                <div className="w-3/20 mx-2">{news.createdAt.slice(0,10)}</div>
                                <div className="w-3/20 mx-2">{news.updatedAt.slice(0,10)}</div>
                            </div>
                        )
                    })
                }

                <div className="w-5/6 my-10 flex flex-row justify-center">
                    <div 
                        className="w-40 mx-5 p-2 text-xl text-white bg-blue-500 rounded-sm text-center font-semibold"
                        onClick={() => changePage(-1)}>Prev
                    </div>
                    <div className="w-40 mx-5 p-2 text-xl text-white bg-blue-500 rounded-sm text-center font-semibold"
                        onClick={() => changePage(1)}>Next
                    </div>
                </div>

            </div>
        </div>
    )
}