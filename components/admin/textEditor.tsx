'use client'
import { useState, useRef } from "react";

// This Component is used for both CREATE & UPDATE of news item.

interface editorProps {
    titleRef : React.RefObject<HTMLDivElement | null>;
    contentRef : React.RefObject<HTMLDivElement | null>;
    prevTitle : string | null;
    prevContent : string[] | null;
}

export default function Editor({titleRef , contentRef, prevTitle, prevContent} : editorProps){
    const [titlePlaceholder, setTitlePlaceholder] = useState(false);

    function emptyPlaceholder(e :React.MouseEvent<HTMLDivElement>){
        if(e.currentTarget.textContent === "Add Title" || e.currentTarget.textContent === "Add Para"){
            e.currentTarget.textContent = " ";
        }
    }

    return (
        <div className="w-4/5 h-screen bg-slate-50 border-r-2 border-r-slate-300">
            {/* Title editor */}
            <div 
                className="text-4xl text-slate-800 font-semibold p-5 outline-none mt-12 ml-10"
                ref={titleRef}
                contentEditable
                onClick={emptyPlaceholder}
            >
                {prevTitle ? prevTitle : "Add Title"}
            </div>
            <div 
                className="text-lg text-slate-800 p-5 outline-none mt-3 ml-10" 
                ref={contentRef}
                contentEditable
                onClick={emptyPlaceholder}
            >
                {prevContent ? prevContent.map((para) => {
                    return(
                        <>
                            <div>{para}</div><br />
                        </>
                    )
                } ) : "Add Para"}
            </div>
        </div>
    );
}