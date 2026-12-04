'use client'

interface formProps {
    handleSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
    isProcessing: boolean
}

export default function Sidebar({ handleSubmit, isProcessing }: formProps) {
    return (
        <div className="w-1/5 h-screen bg-slate-100 text-center">
            <form className="flex flex-col items-center" onSubmit={handleSubmit}>

                {/* Image */}
                <div className="border-b-2 border-slate-300 px-4 py-2">
                    <label className="text-xl text-slate-900  font-medium" htmlFor="">Set Image</label>
                    <input
                        className=" w-full text-black border rounded-sm py-2 px-3 mt-3"
                        type="file" accept="image/*" name="image" id="image" />
                </div>

                {/* Category */}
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

                {/* Slug */}
                <div className="w-full border-b-2 border-slate-300 px-4 py-2">
                    <label className="text-xl text-slate-900  font-medium" htmlFor="">Slug</label>
                    <input
                        className="w-full text-slate-900 rounded-sm py-2 px-3 mt-3 border border-black"
                        type="text" name="slug" id="slug" />
                </div>

                {/* Submit */}
                {isProcessing ?  
                    <div className="w-full px-4 py-2">
                        <div className="flex flex-row justify-center bg-blue-600 w-full text-white rounded-sm px-4 py-2 mt-3">
                            <div className="">Processing...</div>
                            <div className="h-5 w-5 animate-spin rounded-full border-4 border-white border-t-transparent" />
                        </div>
                    </div>
                    :
                    <div className="w-full px-4 py-2">
                        <button 
                            className="bg-blue-600 transition-colors duration-200 hover:bg-blue-500 w-full text-white rounded-sm px-4 py-2 mt-3" 
                            type="submit"
                        >
                            POST
                        </button>
                    </div>
                }
            </form>
        </div>
    );
}