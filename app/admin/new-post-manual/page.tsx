'use client'
import AdminHeader from "@/components/admin/header";
import React from "react";
import Editor from "@/components/admin/textEditor";
import Sidebar from "@/components/admin/sidebar";
import { useRef, useState } from "react";
import {CircleCheck, CircleX } from "lucide-react";

export default function NewPost() {
    const titleRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [postResponse, setPostResponse] = useState<{
        complete : boolean,
        status : number
    }>({
        complete : false,
        status :  0
    });

    async function sendData(e: React.SubmitEvent<HTMLFormElement>) {
        try {
            e.preventDefault();
            setIsProcessing(true);

            const formData = new FormData(e.currentTarget);
            const nzTitle = titleRef.current?.innerText;
            const nzContent = contentRef.current?.innerText;
            
            formData.append("title", nzTitle?? "");
            formData.append("content", nzContent?? "");
            console.log(JSON.stringify(nzContent));
            
            const response = await fetch("/api/news", {
                method: "POST",
                body: formData
            })

            const result = await response.json();

            uploadResponse(response.status);
            if (response.ok) {
                console.log('Success', result);
            }

        } catch (error) {
            console.log(error)
        } finally{
            setIsProcessing(false);
        }

    }

    async function uploadResponse(status : number) {
        setPostResponse({complete : true, status : status});
        setTimeout(()=> {
            setPostResponse({complete : false, status : 0});
        }, 3000)
    }

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        sendData(e);
    }

    return (
        <>
            <AdminHeader />
            {postResponse.complete ? 
                (postResponse.status == 201) ? 
                    <div className="absolute top-0 right-0 flex flex-row slide-in-right z-50 m-5 border border-gray-700 rounded bg-gray-200 text-black py-1 px-3">
                        <div>article upload successful</div>
                        <CircleCheck className="text-green-600 mx-1"/>
                    </div>
                    :
                    <div className="absolute top-0 right-0 flex flex-row slide-in-right z-50 m-5 border border-gray-700 rounded bg-gray-200 text-black py-1 px-3">
                        <div>article upload failed</div>
                        <CircleX className="text-red-600 mx-1"/>
                    </div>
                :
                null
            }
            <main className="w-full flex flex-row">
                <Editor 
                    titleRef={titleRef} 
                    contentRef={contentRef} 
                    prevTitle={null} 
                    prevContent={null}
                />
                <Sidebar 
                    handleSubmit={handleSubmit} 
                    isProcessing={isProcessing} 
                />
            </main>
        </>
    );
}