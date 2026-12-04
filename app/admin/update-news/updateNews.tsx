'use client'
import AdminHeader from "@/components/admin/header";
import React from "react";
import Editor from "@/components/admin/textEditor";
import Sidebar from "@/components/admin/sidebar";
import { useRef, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

interface newsData {
    _id: string;
    title: string;
    category: string;
    imageURL: string;
    imageID: string;
    content: string[];
}

export default function UpdatePost() {
    const titleRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [prevNews, setPrevNews] = useState<newsData | null>(null);
    const searchParams = useSearchParams();
    const [isProcessing, setIsProcessing] = useState(false);

    const id = searchParams.get("id");
    console.log(id);

    useEffect(() => {
        async function getPrevNewsData() {
            const params = new URLSearchParams({
                id: id ? id : "",
                type: "update"
            })

            const response = await fetch(`/api/news?${params}`)
            const result = await response.json();

            if (response.ok) {
                console.log(result);
                setPrevNews(result.news);
            }
        }
        getPrevNewsData();
    }, [])

    async function updateData(e: React.SubmitEvent<HTMLFormElement>) {
        try {
            e.preventDefault();
            setIsProcessing(true);
            
            const formData = await new FormData(e.currentTarget);
            const nzTitle = titleRef.current?.innerText;
            const nzContent = contentRef.current?.innerText;

            formData.append("id", id ?? "");
            formData.append("title", nzTitle ?? "");
            formData.append("content", nzContent ?? "");
            formData.append("prevImageID", prevNews?.imageID ?? "");

            console.log(JSON.stringify(nzContent));

            const response = await fetch("/api/news", {
                method: "PATCH",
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
        updateData(e);
    }

    return (
        <>
            <AdminHeader />
            <main className="w-full flex flex-row">
                <Editor
                    titleRef={titleRef}
                    contentRef={contentRef}
                    prevContent={prevNews ? prevNews.content : null}
                    prevTitle={prevNews ? prevNews.title : null}
                />
                <Sidebar 
                    handleSubmit={handleSubmit}
                    isProcessing={isProcessing} 
                 />
            </main>
        </>
    );
}