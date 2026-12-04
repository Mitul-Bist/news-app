'use client'
import AdminHeader from "@/components/admin/header";
import React from "react";
import Editor from "@/components/admin/textEditor";
import Sidebar from "@/components/admin/sidebar";
import { useRef, useState } from "react";

export default function NewPost() {
    const titleRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [isProcessing, setIsProcessing] = useState(false);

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

            if (response.ok) {
                console.log('Success', result);
            }

        } catch (error) {
            console.log(error)
        } finally{
            setIsProcessing(false);
        }

    }

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        sendData(e);
    }

    return (
        <>
            <AdminHeader />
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