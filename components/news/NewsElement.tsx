'use client'
import Link from "next/link";

interface newsProps {
    id : string;
    image : string;
    title : string;
}

export default function NewsElement({image, title, id} : newsProps){
    return(
        <Link href={`/single-news?id=${id}`}>
            <div className="w-full mt-1 py-4 px-5 flex flex-col justify-start items-center">
                <img className="w-full aspect-7/4 shrink-0 object-cover" src={image} alt="" />
                <p className="w-full text-left text-lg line-clamp-2">{title}</p>
            </div>
        </Link>
    );
}