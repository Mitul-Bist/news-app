'use client'
import Link from "next/link"
import { useEffect, useState } from "react"
import { Newspaper, UserStar, Server, ArrowDownUp } from "lucide-react"

interface newsData {
    _id: string;
    title: string;
    category: string;
    imageURL: string;
    createdAt: string;
    updatedAt: string;
}

export default function Admin() {
    const [data, setData] = useState<newsData[]>([]);
    const [totalNewsItems, setTotalNewsItems] = useState(0);
    const [storage, setStorage] = useState("0");
    const [bandwidth, setBandwidth] = useState("0");


    useEffect(() => {
        async function getNewsData() {
            const params = new URLSearchParams({
                limit: "5",
                type: "view-posts"
            })

            const response = await fetch(`/api/news?${params}`);
            const result = await response.json();
            if (response.ok) {
                console.log(result);
                setData(result.news);
                setTotalNewsItems(result.total);
            }
        }

        async function getUsage() {
            const response = await fetch(`/api/cloud`);
            const result = await response.json();
            if (response.ok) {
                console.log(result);
                const store = result.storage.used_percent;
                const band = result.bandwidth.used_percent;
                setStorage(store);
                setBandwidth(band);
            }
        }

        getNewsData();
        getUsage();
    }, [])

    return (
        <div className="flex flex-col justify-center items-center bg-slate-200">
            <div className="bg-cyan-500 w-full flex flex-col h-50 items-center">
                {/* <div className="text-5xl text-white font-bold text-center py-5">News App </div> */}

                <div className="w-full mt-5 flex flex-row items-center justify-around">
                    <div className="text-5xl text-white font-bold text-center py-5">
                        Admin Dashboard
                    </div>
                    <div className="flex flex-row items-cente text-2xl font-semibold rounded-sm">
                        <Link 
                            href={"/admin/new-post-manual"} 
                            className="flex flex-col items-center text-slate-800 bg-white m-3 p-1 px-8 rounded-sm hover:scale-105 transition-all shadow-sm">
                            <div>Add Post</div>
                            <div className="text-base font-light">publish news</div>
                        </Link>
                        {/* <div className="bg-black/15 h-0.5 w-full"></div> */}
                        <Link 
                            href={"/admin/view-posts"} 
                            className="flex flex-col items-center text-slate-800 bg-white m-3 p-1 px-8 rounded-sm hover:scale-105 transition-all shadow-sm">
                            <div>View All Posts</div>
                            <div className="text-base font-light">view edit delete</div>
                        </Link>
                    </div>
                </div>

            </div>


            {/* STATS CARDS */}
            <div className="relative bottom-20 flex flex-row justify-center">

                <div className="w-70 h-40 bg-white rounded-md m-5 p-5 shadow-md">
                    <div className="flex flex-row justify-between">
                        <div>Total Articles</div>
                        <div><Newspaper></Newspaper></div>
                    </div>
                    <div className="text-slate-900 text-4xl font-semibold mt-8">{totalNewsItems}</div>
                    <div className="text-slate-700">articles Posted</div>
                </div>

                <div className="w-70 h-40 bg-white rounded-md m-5 p-5 shadow-md">
                    <div className="flex flex-row justify-between">
                        <div>Administrators</div>
                        <div><UserStar></UserStar></div>
                    </div>
                    <div className="text-slate-900 text-4xl font-semibold mt-8">X </div>
                    <div className="text-slate-700">admins</div>
                </div>

                <div className="w-70 h-40 bg-white rounded-md m-5 p-5 shadow-md">
                    <div className="flex flex-row justify-between">
                        <div>Media Storage</div>
                        <div><Server></Server></div>
                    </div>
                    <div className="text-slate-900 text-4xl font-semibold mt-8">{storage}%</div>
                    <div className="text-slate-700">free Space Remaining</div>
                </div>

                <div className="w-70 h-40 bg-white rounded-md m-5 p-5 shadow-md">
                    <div className="flex flex-row justify-between">
                        <div>Bandwidth used</div>
                        <div><ArrowDownUp></ArrowDownUp></div>
                    </div>
                    <div className="text-slate-900 text-4xl font-semibold mt-8">{bandwidth}%</div>
                    <div className="text-slate-700">Bandwidth Remaining</div>
                </div>

            </div>

            {/* RECENTLY PUBLISHED NEWS SECTION*/}

            <div className="w-full relative bottom-10 flex flex-col justify-center items-center ">

                <div className="text-2xl font-semibold m-2">Recently Published</div>
                <div className="w-4/6 flex flex-row justify-around border-y-2 border-y-amber-300 bg-amber-200">
                    <div className="w-1/20 mx-2 text-lg ">S.no</div>
                    <div className="w-6/20 mx-2 text-lg ">title</div>
                    <div className="w-3/20 mx-2 text-lg ">Category</div>
                    <div className="w-2/20 mx-2 text-lg ">Image</div>
                    <div className="w-3/20 mx-2 text-lg ">Date Created</div>
                </div>

                {
                    data.length == 0 && <div className="mt-3 text-xl font-semibold">Loading...</div>
                }

                {
                    data.map((news, i) => {
                        return (
                            <div className={`w-4/6 flex flex-row justify-around items-center ${i % 2 == 0 ? "bg-slate-100" : "bg-white"}`}>
                                <div className="w-1/20 mx-2">{i + 1}</div>
                                <div className="w-6/20 mx-2">{news.title}</div>
                                <div className="w-3/20 mx-2">{news.category}</div>
                                <div className="w-2/20 mx-2">
                                    <img src={news.imageURL} className="w-full object-cover aspect-square" />
                                </div>
                                <div className="w-3/20 mx-2">{news.createdAt.slice(0, 10)}</div>
                            </div>
                        )
                    })
                }
            </div>

        </div>
    )
}