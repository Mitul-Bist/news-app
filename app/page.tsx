'use client'
import Image from "next/image";
import Header from "../components/header/Header";
import NewsElement from "../components/news/NewsElement"
import Featured from "@/components/news/Featured";
import HeroSection from "@/components/news/hero_section";
import UKsection from "@/components/news/uttarakhand";
import TopStories from "@/components/news/top_stories";
import { useState, useEffect } from "react";
import Footer from "@/components/header/Footer";

interface newsItem {
    _id: string;
    title: string;
    content: string[];
    category: string;
    imageURL: string;
    slug : string;
}


export default function Home() {
  const [news,setNews] = useState<newsItem[]>([]);

  // GET NEWS ON INITIALIZATION 
  useEffect(() => {
    async function getNews(){
      const params = new URLSearchParams({
          limit : "20",
          type : "home"
      })
      
      const response = await fetch(`/api/news?${params}`);
      const result = await response.json();
      if(response.ok){
        console.log(result);
        setNews(result.news);
      }
    }
    getNews();
  }, [])

  return (
    <div>
      <Header />
      <div className="flex flex-col items-center">
        <div className="w-5/6">
          <HeroSection news={news}/>
          <TopStories news={news}/>
          <UKsection news={news}/>
        </div>
      </div>
      <Footer />
    </div>
  );
}
