'use client'
import { useState, useEffect } from "react";

interface newsObj {
    title : string; 
    image : string;
    content : string[];
    category : string;
}

interface newsProps {
    newsObj : newsObj;
}

export default function NewsArticle({newsObj} : newsProps) {
    const newsContent = newsObj.content.map((para) => {
        return (
            <>
                <p>{para} </p>
                <br />
            </>
        );
    })

    return (
        <div className="w-5/8 bg-amber-100 flex-col justify-between items-center ml-30" >
            <h1 className="w-full font-bold text-5xl">{newsObj.title}</h1>
            <img className="w-full aspect-7/5 shrink-0 mt-4" src={newsObj.image} alt="" />
            <div className="text-lg">
                {newsContent}
            </div>
        </div>
    );
}

// async function getNews(){
//     const response = await fetch("/api/news");
//     const data = await response.json();

//     console.log(data.message);
//     const newsData = {}; 

//     for(const key in data.news){
//         if(key !== "image"){
//             newsData[key] = data.news[key];
//         }
//     }

//     return newsData;
// }

// export default function NewsArticle(props) {
//     const [newsContent, setNewsContent] = useState(null);

//      useEffect(() => {
//         async function getNews() {
//             const response = await fetch("/api/news");
//             const data = await response.json();

//             console.log(data.message);

//             const newsData = {};

//             for (const key in data.news) {
//                 if (key !== "image") {
//                     newsData[key] = data.news[key];
//                 }
//             }

//             setNewsContent(newsData);
//         }

//         getNews();
//     }, []);


//     return (
//         <div className="w-5/8 bg-amber-100 flex-col justify-between items-center ml-30" >
//             <h1 className="w-full font-bold text-5xl">{newsContent?.title}</h1>
//             <img className="w-full aspect-7/5 shrink-0 mt-4" src="" alt="" />
//             <div className="text-lg">
//                 {newsContent?.content}
//             </div>
//         </div>
//     );
// }