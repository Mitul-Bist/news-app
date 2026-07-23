import Image from "next/image";
import Header from "../components/header/Header";
import NewsElement from "../components/news/NewsElement"
import Featured from "@/components/news/Featured";

export default function Home() {
  return (
    <div>
      <Header />
      <main className="mt-5 flex flex-row justify-center items-start">
        {/* left row */}
        <div className="w-1/5 mx-1">
          <div className="text-2xl">Latest</div>
          <NewsElement
            image="../news_img/ukraine.jpg"
            title="sikkim tunnel accident"
          />
          <NewsElement
            image="../news_img/ukraine.jpg"
            title="sikkim tunnel accident"
          />
        </div>


        {/* center row */}
        <Featured
          image="../news_img/ukraine.jpg"
          title="sikkim tunnel accident"
          content=
          {`Sikkim is a state in northeast India, bordered by Bhutan, Tibet and Nepal.
          Part of the Himalayas, the area has a dramatic landscape that includes India’s 
          highest mountain, 8,586m Kangchenjunga. Sikkim is`}
        />



        {/* right row */}
        <div className="w-1/5 mx-1" >
          <div className="text-2xl">India</div>
          <NewsElement
            image="../news_img/ukraine.jpg"
            title="sikkim tunnel accident"
          />
          <NewsElement
            image="../news_img/ukraine.jpg"
            title="sikkim tunnel accident"
          />
        </div>
      </main>
    </div>
  );
}
