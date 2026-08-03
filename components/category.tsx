'use client'
import NewsElement from "./news/NewsElement";
import Featured from "./news/Featured";

interface categoryProps {
    categoryName: string;
}

export default function Category({ categoryName }: categoryProps) {
    return (
        <div className="flex flex-col items-center">

            <h1 className="w-full text-center text-3xl font-semibold bg-amber-100">{categoryName}</h1>
            <div className="flex flex-col justify-center mt-3 w-5/6">

                <div className="flex flex-row ">
                    <Featured
                        image="/news_img/sikkim.jpg"
                        title="tunnel collapses in uttarakhand. Several people injured"
                        content=""
                        id="nothing"
                    />

                    {/* COL 1 */}
                    <div className="ml-1 w-1/2">
                        <div className="text-2xl px-5 font-semibold"></div>
                        <div className="mx-5 w-18 h-1 bg-amber-500 rounded-sm"></div>
                        <NewsElement
                            image="/news_img/sikkim.jpg"
                            title="tunnel collapses in uttarakhand. Several people injured"
                            id="nothing"
                        />
                        <NewsElement
                            image="/news_img/sikkim.jpg"
                            title="tunnel collapses in uttarakhand. Several people injured"
                            id="nothing"
                        />
                    </div>

                    {/* COL 2 */}
                    <div className="ml-1 w-1/2" >
                        <div className="text-2xl px-5 font-semibold"></div>
                        <div className="mx-5 w-18 h-1 bg-amber-500 rounded-sm"></div>
                        <NewsElement
                            image="/news_img/sikkim.jpg"
                            title="tunnel collapses in uttarakhand. Several people injured"
                            id="nothing"
                        />
                        <NewsElement
                            image="/news_img/sikkim.jpg"
                            title="tunnel collapses in uttarakhand. Several people injured"
                            id="nothing"
                        />
                    </div>

                </div>


                <div className="mt-4 ">
                    <div className="ml-5 text-2xl font-semibold">Top Stories</div>
                    <div className="mx-5 h-0.5 bg-amber-500"></div>
                    <div className="flex flex-row">
                        <div className="ml-2">
                            <NewsElement
                                image="/news_img/sikkim.jpg"
                                title="tunnel collapses in uttarakhand. Several people injured"
                                id="nothing" />
                        </div>
                        <div className="ml-2">
                            <NewsElement
                                image="/news_img/sikkim.jpg"
                                title="tunnel collapses in uttarakhand. Several people injured"
                                id="nothing" />
                        </div>
                        <div className="ml-2">
                            <NewsElement
                                image="/news_img/sikkim.jpg"
                                title="tunnel collapses in uttarakhand. Several people injured"
                                id="nothing" />
                        </div>
                        <div className="ml-2">
                            <NewsElement
                                image="/news_img/sikkim.jpg"
                                title="tunnel collapses in uttarakhand. Several people injured"
                                id="nothing" />
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}