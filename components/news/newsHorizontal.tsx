'use client'
import Link from "next/link";

interface newsProps {
    id : string;
    image : string;
    title : string;
}

export default function NewsElementHorizontal({image, title, id} : newsProps){
    return(
        <Link href={`/single-news?id=${id}`}>
            <div className="w-full pb-2 px-5 flex flex-row justify-start ">
                <img className="w-2/6 aspect-7/4 shrink-0 object-cover" src={image} alt="" />
                <p className="w-4/6 text-lg px-3">{title}</p>
            </div>
        </Link>
    );
}