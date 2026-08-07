'use client'
import AdminHeader from "@/components/admin/header"
import { useState } from "react"
import React from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [login, setLogin] = useState(true);
    const router = useRouter();

    async function handleSubmit(e:React.SubmitEvent<HTMLFormElement>, type : string) {
        try {
            e.preventDefault();

            const formdata = new FormData(e.currentTarget);
            formdata.append("type", type);

            const response = await fetch("/api/auth", {
                method : "POST",
                body : formdata
            });

            const result = await response.json();

            console.log(result);
            if(response.ok) {
                console.log("redirect")
                router.push("/admin");
                console.log("after push");
            }

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <AdminHeader />

            {
                login ?
                    // LOGIN FORM 
                    <form 
                        onSubmit={(e) => handleSubmit(e, "login")}
                        className="w-full max-w-sm mx-auto bg-white p-8 rounded-xl shadow-md flex flex-col gap-5">
                        <h1 className="text-2xl font-bold text-center text-slate-800">
                            Admin Login
                        </h1>

                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="username"
                                className="text-sm font-medium text-slate-700"
                            >
                                Username
                            </label>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                placeholder="Enter your username"
                                className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="password"
                                className="text-sm font-medium text-slate-700"
                            >
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Enter your password"
                                className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-lg bg-cyan-600 py-2 text-white font-semibold hover:bg-cyan-700 transition-colors"
                        >
                            Login
                        </button>
                    </form>

                    :

                    // REGISTRATION FORM
                    <form
                        onSubmit={(e) => handleSubmit(e, "register")} 
                        className="w-full max-w-sm mx-auto bg-white p-8 rounded-xl shadow-md flex flex-col gap-5">
                        <h1 className="text-2xl font-bold text-center text-slate-800">
                            Admin Sign Up
                        </h1>

                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="name"
                                className="text-sm font-medium text-slate-700"
                            >
                                Your Name
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="Enter your name"
                                className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="email"
                                className="text-sm font-medium text-slate-700"
                            >
                                Email 
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Enter your email"
                                className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="username"
                                className="text-sm font-medium text-slate-700"
                            >
                                Username
                            </label>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                placeholder="Enter your username"
                                className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="password"
                                className="text-sm font-medium text-slate-700"
                            >
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Enter your password"
                                className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-lg bg-cyan-600 py-2 text-white font-semibold hover:bg-cyan-700 transition-colors"
                        >
                            Submit
                        </button>
                    </form>
            }


            {
                login ?
                    // SIGN UP OPTION
                    <div className="w-full flex flex-col items-center">
                        <div>Don't Have An Account,
                            <span
                                className="text-blue-500 font-semibold cursor-pointer"
                                onClick={() => setLogin(false)}
                            > Sign Up</span>
                        </div>
                    </div>

                    :

                    // LOGIN OPTION
                    <div className="w-full flex flex-col items-center">
                        <div>Back to 
                            <span
                                className="text-blue-500 font-semibold cursor-pointer"
                                onClick={() => setLogin(true)}
                            > Log In</span>
                        </div>
                    </div>
            }


        </>

    )
}