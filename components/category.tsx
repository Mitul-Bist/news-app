'use client'

interface categoryProps {
    categoryName : string;
}

export default function Category({categoryName} : categoryProps){
    return(
        <div className="flex flex-col items-center mt-3 bg-gray-200">
            <h1 className="text-3xl">{categoryName}</h1>
        </div>
    );
}