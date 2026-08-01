'use client'

interface newsProps {
    image : string;
    title : string;
}

export default function NewsElement({image, title} : newsProps){
    return(
        <div className="w-full mt-1 py-4 px-5 flex flex-col justify-start items-center">
            <img className="w-full aspect-7/4 shrink-0 object-cover" src={image} alt="" />
            <p className="w-full text-left text-lg">{title}</p>
        </div>
    );
}