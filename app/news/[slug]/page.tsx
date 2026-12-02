'use client'
import Header from "@/components/header/Header";
import Footer from "@/components/header/Footer";
import NewsArticle from "@/components/news_article";
import { useSearchParams } from "next/navigation";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
 

const otherNews = [
    {
        thumbnail : "/news_img/sikkim.jpg",
        title : "Sikkim tunnel collapse toll rises to 20, rescue operations continue"
    },
    {
        thumbnail : "/news_img/ukraine.jpg",
        title : "Four Indians killed in attack on ship leaving Ukraine's Odesa, New Delhi says"
    },
    {
        thumbnail : "/news_img/mussorie.jpg",
        title : "Heavy Rains Cause Major Cracks, Shut Dehradun-Mussoorie Road"
    },
    {
        thumbnail : "/news_img/skyroot.jpg",
        title : "Skyroot’s Vikram-1 success shows it’s time for ISRO to redefine its role"
    },
    {
        thumbnail : "/news_img/RG3.jpg",
        title : "After Dharna And Detention, Rahul Gandhi's Five Demands To The Centre"
    }
]

const mostPopular = otherNews.map( (news) => 
    <div className="w-full mt-3 flex flex-row justify-center border-b-2 border-b-black/15 pb-3">
        <img className="w-1/4 aspect-square object-cover" src={news.thumbnail} alt="" />
        <p className="px-2 text-[17px]">{news.title}</p>
    </div>
)

interface newsObj {
    title: string;
    content: string[];
    imageURL: string;
}

export default function SingleNewsPage(){
    const [news, setNews] = useState<newsObj>({title : "" , content :[] , imageURL : ""});
    const searchParams = useSearchParams();
    const params = useParams();
    const slug = params.slug as string;



    useEffect(() => {
        async function getNewsByID() {
            const searchParams = new URLSearchParams({
                slug :  slug,
                type : "article"
            })

            const response = await fetch(`/api/news?${searchParams}`)
            const result = await response.json();
            if(response.ok){
                console.log(result);
                setNews(result.news);
            }
        }

        getNewsByID();
    }, [])

    return(
        <div>
            <Header />
            <p>this route will display a single news article</p>
            <div className="flex flex-row">
                {/* news article */}
                <NewsArticle
                    newsObj = {news}
                />

                {/* other news links */}
                <div className="w-2/9 ml-5 bg-amber-100 flex flex-col items-center">
                    <h2 className="text-2xl font-semibold">Most Popular</h2>
                    <div>
                        {mostPopular}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
    
// export default function News(){
//     return(
//         <div>
//             <Header />
//             <p>this route will display a single news article</p>
//             <div className="flex flex-row">
//                 {/* news article */}
//                 <NewsArticle
//                     newsObj = {newsArr[2]}
//                 />

//                 {/* other news links */}
//                 <div className="w-2/9 ml-5 bg-amber-100 flex flex-col items-center">
//                     <h2 className="text-2xl font-semibold">Most Popular</h2>
//                     <div>
//                         {mostPopular}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
}