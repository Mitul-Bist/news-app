'use client'

interface formProps {
    handleSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
}

export default function Sidebar({ handleSubmit }: formProps) {
    return (
        <div className="w-1/5 h-screen bg-slate-100 text-center">
            <form className="flex flex-col items-center" onSubmit={handleSubmit}>

                <div className="border-b-2 border-slate-300 px-4 py-2">
                    <label className="text-xl text-slate-900  font-medium" htmlFor="">Set Image</label>
                    <input
                        className="bg-blue-500 w-60 text-white rounded-sm p-1 mt-3"
                        type="file" accept="image/*" name="image" id="image" />
                </div>

                <div className="w-full border-b-2 border-slate-300 px-4 py-2">
                    <label className="text-xl text-slate-900  font-medium" htmlFor="category">
                        Category
                    </label>
                    <select
                        id="category"
                        name="category"
                        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-3"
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
                
                <div className="border-b-2 border-slate-300 px-4 py-2">
                    <label className="text-xl text-slate-900  font-medium" htmlFor="">Slug</label>
                    <input
                        className="w-60 text-white rounded-sm p-1 mt-3 border border-black"
                        type="text" name="slug" id="slug" />
                </div>


                <button className="bg-blue-500 w-60 text-white rounded-sm p-1 mt-3" type="submit">POST</button>
            </form>
        </div>
    );
}