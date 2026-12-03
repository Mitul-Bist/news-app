'use client'
import AdminHeader from "@/components/admin/header"
import { useState, useEffect } from "react"
import { Pencil, Trash2, Eye } from "lucide-react"
import Link from "next/link"

interface newsData {
    _id: string;
    title: string;
    category: string;
    imageURL: string;
    imageID : string;
    createdAt: string;
    updatedAt: string;
    slug: string;
}

export default function View() {
    const [data, setData] = useState<newsData[]>([]);
    const [page, setPage] = useState(1);
    const [totalNewsItems, setTotalNewsItems] = useState(0);
    const [isProcessing, setIsProcessing] = useState(false);
    console.log("render");

    async function getNewsData(page : number) {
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
            setTotalNewsItems(result.total);
        }
    }

    useEffect(() => {
        getNewsData(page);
    }, [page])

    // gets next 10 pages
    function changePage(x: number) {
        console.log(totalNewsItems);
        if (page + x > 0 && page + x <= Math.ceil(totalNewsItems / 10)) {
            setPage(prev => prev + x);
        }
    }

    async function deleteNews(id: string, imageID: string) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this News Item?"
        )
        if (!confirmed) return;

        setIsProcessing(true);  //freeze
        try{
            const params = new URLSearchParams({
                id: id ? id : "",
                imageID : imageID ? imageID : ""
            })
    
            const response = await fetch(`/api/news?${params}`, {
                method: "DELETE"
            });
            const result = await response.json();
    
            if (response.ok) {
                getNewsData(page);
                console.log(result);
            }
        }
        catch(error){
            console.error("Delte Failed : ", error);
        }
        finally{
            setIsProcessing(false); //unfreeze
        }

    }

    return (
        <div className=" ">
            <AdminHeader />
            {/* Full-screen blocking overlay - FREEZE */}
            {isProcessing && (
            <div 
                aria-busy="true"
                className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[1px] cursor-wait"
            >
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-white border-t-transparent" />
                <p className="mt-3 text-sm font-medium text-white">
                    Processing...
                </p>
            </div>
            )}

            <div className="w-full flex flex-col items-center">
                <div className="text-2xl font-semibold m-2">Most Recent</div>
                <div className="w-5/6 flex flex-row justify-center border-y-2 border-y-amber-300 bg-amber-200">
                    <div className="w-1/20 mx-2 text-lg ">S.no</div>
                    <div className="w-6/20 mx-2 text-lg ">title</div>
                    <div className="w-3/20 mx-2 text-lg ">Category</div>
                    <div className="w-2/20 mx-2 text-lg ">Image</div>
                    <div className="w-3/20 mx-2 text-lg ">Date Created</div>
                    <div className="w-3/20 mx-2 text-lg ">Last Modified</div>
                    <div className="w-2/20 mx-2 text-lg ">Action</div>
                </div>

                {
                    data.length == 0 && <div className="mt-3 text-xl font-semibold">Loading...</div>
                }


                {
                    data.map((news, i) => {
                        return (
                            <div className={`w-5/6 flex flex-row justify-center items-center ${i % 2 == 0 ? "bg-slate-100" : "bg-white"}`}>
                                <div className="w-1/20 mx-2">{i + 1 + (page - 1) * 10}</div>
                                <div className="w-6/20 mx-2">{news.title}</div>
                                <div className="w-3/20 mx-2">{news.category}</div>
                                <div className="w-2/20 mx-2">
                                    <img src={news.imageURL} className="w-full object-cover aspect-square" />
                                </div>
                                <div className="w-3/20 mx-2">{news.createdAt.slice(0, 10)}</div>
                                <div className="w-3/20 mx-2">{news.updatedAt.slice(0, 10)}</div>
                                <div className="w-2/20 mx-2 flex flex-row justify-around">
                                    {/* VIEW */}
                                    <Link 
                                        className="p-1.5 transition-colors duration-200 hover:bg-gray-300 rounded-full"
                                        href={`/news/${news.slug}`}
                                    >
                                        <Eye />
                                    </Link>
                                    {/* EDIT */}
                                    <Link 
                                        className="p-1.5 transition-colors duration-200 hover:bg-gray-300 rounded-full"
                                        href={`/admin/update-news?id=${news._id}`}
                                    >
                                        <Pencil />
                                    </Link>
                                    {/* DELETE */}
                                    <div 
                                        className="p-1.5 transition-colors duration-200 hover:bg-gray-300 rounded-full"
                                        onClick={() => deleteNews(news._id, news.imageID)}
                                    >
                                        <Trash2 />
                                    </div>
                                </div>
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