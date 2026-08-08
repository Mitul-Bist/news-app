'use client'
import Link from "next/link";

interface newsProps {
    id: string;
    image: string;
    title: string;
    content: string;
    slug: string;
}

export default function Featured({ image, title, content, id, slug}: newsProps) {
    return (
        <Link href={`/news/${slug}`} className="w-5/6 py-4 pr-2 flex flex-col justify-start items-center shadow-md ">
            <img className="w-full aspect-7/5 shrink-0 object-cover" src={image} alt="" />
            <p className="w-full text-3xl font-semibold mt-1 text-left">{title}</p>
            <div className="w-full h-0.5 bg-gradient-to-r from-amber-500 to-white pr-5"></div>
            <p className="w-full text-lg mt-1">{content}</p>
        </Link>
    );
}