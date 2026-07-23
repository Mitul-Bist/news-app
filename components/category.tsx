export default function Category(props){
    return(
        <div className="flex flex-col items-center mt-3 bg-gray-200">
            <h1 className="text-3xl">{props.categoryName}</h1>
        </div>
    );
}