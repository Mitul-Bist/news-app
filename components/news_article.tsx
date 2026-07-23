export default function NewsArticle(props) {
    return(
        <div className="w-5/8 bg-amber-100 flex-col justify-between items-center ml-30" >
            <h1 className="w-full font-bold text-5xl">{props.newsObj.title}</h1>
            <img className="w-full aspect-7/5 shrink-0 mt-4" src={props.newsObj.image} alt="" />
            <div className="text-lg">
                {props.newsObj.content}
            </div>
        </div>
    );
}