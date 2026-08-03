'use client'
import Link from "next/link"

export default function Admin() {
    return (
        <div className="flex flex-col justify-center items-center">
            <div className="w-1/2">
                <div className="text-4xl text-slate-900 font-bold bg-blue-400 text-center p-5">ADMIN PANEL</div>
                <div className="flex flex-col items-center bg-blue-200 text-3xl font-semibold p-5">
                    <Link href={"/admin/new-post"}>Add Post</Link>
                    <Link href={"/admin/view-posts"}>View All Posts</Link>
                </div>
            </div>
        </div>
    )
}