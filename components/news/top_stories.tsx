import NewsElement from "./NewsElement"
import NewsElementHorizontal from "./NewsElement"

interface newsItem {
    _id: string;
    title: string;
    content: string[];
    category: string;
    imageURL: string;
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
                        title={news[5]?.title} />
                </div>
                <div className="ml-2">
                    <NewsElement
                        image={news[6]?.imageURL}
                        title={news[6]?.title} />
                </div>
                <div className="ml-2">
                    <NewsElement
                        image={news[7]?.imageURL}
                        title={news[7]?.title} />
                </div>
                <div className="ml-2">
                    <NewsElement
                        image={news[8]?.imageURL}
                        title={news[8]?.title} />
                </div>
            </div>
        </div>
    )
}