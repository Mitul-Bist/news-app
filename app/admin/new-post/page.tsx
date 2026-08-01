'use client'
import AdminHeader from "@/components/admin/header";
import React from "react";

export default function NewPost() {

    async function handleSubmit(e : React.SubmitEvent<HTMLFormElement>){
        try {
            e.preventDefault();

            const formData = await new FormData(e.currentTarget);
            
            const response = await fetch("/api/news", {
                method : "POST",
                body : formData
            })
            
            const result = await response.json();

            if(response.ok){
                console.log('Success', result);
            }

        } catch (error) {
            console.log(error)
        }

    }

    return (
        <>
            <AdminHeader />
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md space-y-5">
                <div>
                    <label htmlFor="title" className="block mb-1 font-medium">
                        Title
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        placeholder="Enter news title"
                        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label htmlFor="content" className="block mb-1 font-medium">
                        Content
                    </label>
                    <textarea
                        id="content"
                        name="content"
                        rows={8}
                        placeholder="Write the news content..."
                        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label htmlFor="image" className="block mb-1 font-medium">
                        Image
                    </label>
                    <input
                        type="file"
                        id="image"
                        name="image"
                        accept="image/*"
                        className="w-full border rounded-md px-3 py-2"
                    />
                </div>

                <div>
                    <label htmlFor="category" className="block mb-1 font-medium">
                        Category
                    </label>
                    <select
                        id="category"
                        name="category"
                        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">Select a category</option>
                        <option value="uttarakhand">Uttarakhand</option>
                        <option value="india">India</option>
                        <option value="world">World</option>
                        <option value="sport">Sport</option>
                        <option value="education">Education</option>
                        <option value="entertainment">Entertainment</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
                >
                    Add News
                </button>
            </form>
        </>
    );
}