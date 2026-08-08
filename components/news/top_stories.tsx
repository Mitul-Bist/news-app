import NewsElement from "./NewsElement"
import NewsElementHorizontal from "./NewsElement"

interface newsItem {
    _id: string;
    title: string;
    content: string[];
    category: string;
    imageURL: string;
    slug: string;
}

interface newsProps {
    news: newsItem[];
}

export default function TopStories({ news }: newsProps) {
    return (
        <div className="mt-4 ">
            <div className="ml-5 text-2xl font-semibold">Top Stories</div>
            <div className="mx-5 h-0.5 bg-amber-500"></div>
            <div className="flex flex-row">
                <div className="ml-2">
                    <NewsElement
                        image={news[5]?.imageURL}
                        title={news[5]?.title}
                        id={news[5]?._id}
                        slug={news[5]?.slug}
                    />
                </div>
                <div className="ml-2">
                    <NewsElement
                        image={news[6]?.imageURL}
                        title={news[6]?.title}
                        id={news[6]?._id}
                        slug={news[6]?.slug}
                    />
                </div>
                <div className="ml-2">
                    <NewsElement
                        image={news[7]?.imageURL}
                        title={news[7]?.title}
                        id={news[7]?._id}
                        slug={news[7]?.slug}
                    />
                </div>
                <div className="ml-2">
                    <NewsElement
                        image={news[8]?.imageURL}
                        title={news[8]?.title}
                        id={news[8]?._id}
                        slug={news[8]?.slug}
                    />
                </div>
            </div>
        </div>
    )
}