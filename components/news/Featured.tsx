export default function Featured(props){
    return(
        <div className="w-1/3 aspect-square bg-olive-100 py-4 flex flex-col justify-between items-center shadow-md shadow-black/30">
            <img className="w-7/8 aspect-7/5 shrink-0" src={props.image} alt="" />
            <p className="">{props.title}</p>
            <p>{props.content}</p>
        </div>
    );
}