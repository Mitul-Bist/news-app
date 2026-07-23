export default function NewsElement(props){
    return(
        <div className="w-full mt-1 aspect-square bg-olive-100 py-4 flex flex-col justify-between items-center shadow-md shadow-black/30">
            <img className="w-7/8 aspect-7/5 shrink-0" src={props.image} alt="" />
            <p className="">{props.title}</p>
        </div>
    );
}