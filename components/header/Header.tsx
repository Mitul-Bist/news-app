'use client'
import Link from "next/link";

const sections = [
    { 
        sName : "Uttarakhand",
        sLink : "/category/uttarakhand"
    },
    { 
        sName : "World",
        sLink : "/category/world"
    },
    { 
        sName : "India",
        sLink : "/category/india"
    },
    { 
        sName : "Sport",
        sLink : "/category/sport"
    },
    { 
        sName : "Education",
        sLink : "/category/education"
    },
    { 
        sName : "Entertainment",
        sLink : "/category/entertainment"
    },
]

const sectionRender = sections.map((sec) =>
    <Link href={sec.sLink}>
        <div className="text-xl font-semibold mt-1 mx-4">
            {sec.sName}
        </div>
    </Link>)

export default function Header(){
    return(
        <div className="bg-cyan-500 text-white p-7 flex flex-col justify-center items-center shadow-md shadow-black/30">
            <Link href="/">
                <h1 className="text-6xl font-bold">News App</h1>
            </Link>
            <div className="flex flex-row mt-2">
                {sectionRender}
            </div>
        </div>
    );
}