'use client'
import Link from "next/link"
import { siFacebook, siInstagram, siX, siYoutube, siWhatsapp } from "simple-icons";

export default function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-cyan-500">
            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">

                {/* Top Section */}
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">

                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <h2 className="text-2xl font-bold tracking-tight text-white">
                            News<span className="text-red-600">ly</span>
                        </h2>

                        <p className="mt-4 max-w-md text-sm leading-6 text-white">
                            Stay informed with the latest news, stories and analysis
                            from around the world.
                        </p>

                        {/* Social Links */}
                        <div className="mt-6 max-w-md flex flex-row justify-between">
                            <svg fill = "white" width="24" height="24">
                                <path d = { siFacebook.path} />
                            </svg>
                            <svg fill = "white" width="24" height="24">
                                <path d = { siInstagram.path} />
                            </svg>
                            <svg fill = "white" width="24" height="24">
                                <path d = { siX.path} />
                            </svg>                            
                            <svg fill = "white" width="24" height="24">
                                <path d = { siYoutube.path} />
                            </svg>                            
                            <svg fill = "white" width="24" height="24">
                                <path d = { siWhatsapp.path} />
                            </svg>                            
                        </div>


                    </div>

                    {/* Explore */}
                    <div className="lg:col-span-2">
                        <h3 className="text-sm font-semibold text-white">
                            Explore
                        </h3>

                        <div className="flex flex-row justify-between">
                            <div className="mt-4 space-y-3 flex flex-col">
                                <Link href="/" className="text-sm text-white hover:text-gray-900">
                                    Home
                                </Link>
                                <Link href="/latest" className="text-sm text-white hover:text-gray-900">
                                    Latest News
                                </Link>
                                <Link href="/india" className="text-sm text-white hover:text-gray-900">
                                    India 
                                </Link>
                                <Link href="/world" className="text-sm text-white hover:text-gray-900">
                                    World 
                                </Link>
                            </div>
                            <div className="mt-4 space-y-3 flex flex-col">
                                <Link href="/technology" className="text-sm text-white hover:text-gray-900">
                                    Politics
                                </Link>
                                <Link href="/sports" className="text-sm text-white hover:text-gray-900">
                                    Business
                                </Link>
                                <Link href="/sports" className="text-sm text-white hover:text-gray-900">
                                    Sports
                                </Link>
                                <Link href="/sports" className="text-sm text-white hover:text-gray-900">
                                    Technology
                                </Link>
                            </div>
                            <div className="mt-4 space-y-3 flex flex-col">
                                <Link href="/technology" className="text-sm text-white hover:text-gray-900">
                                    Health
                                </Link>
                                <Link href="/sports" className="text-sm text-white hover:text-gray-900">
                                    Environment
                                </Link>
                                <Link href="/sports" className="text-sm text-white hover:text-gray-900">
                                    Lifestyle
                                </Link>
                                <Link href="/sports" className="text-sm text-white hover:text-gray-900">
                                    Science
                                </Link>
                            </div>
                            <div className="mt-4 space-y-3 flex flex-col">
                                <Link href="/technology" className="text-sm text-white hover:text-gray-900">
                                    Entertainment
                                </Link>
                                <Link href="/sports" className="text-sm text-white hover:text-gray-900">
                                    Education
                                </Link>
                                <Link href="/sports" className="text-sm text-white hover:text-gray-900">
                                    Uttarakhand
                                </Link>
                                <Link href="/sports" className="text-sm text-white hover:text-gray-900">
                                    States
                                </Link>
                            </div>
{/*                            
World
India
National
International
Local
Entertainment
Education
Health
Science
Environment
Lifestyle
Culture
Opinion
Editorial
*/}
                        </div>
                    </div>


                </div>

                {/* Bottom Section */}
                <div className="mt-12 flex flex-col gap-4 border-t border-gray-200 pt-8 sm:flex-row sm:items-center sm:justify-between">

                    <p className="text-xs text-white">
                        © {new Date().getFullYear()} Newsly. All rights reserved.
                    </p>

                    {/* Company */}
                    <div className="w-2/5 mt-4 space-y-3 flex flex-row justify-around">
                        <Link href="/about" className="text-sm text-white hover:text-gray-900">
                            About Us
                        </Link>
                        <Link href="/contact" className="text-sm text-white hover:text-gray-900">
                            Contact
                        </Link>
                        <Link href="/careers" className="text-sm text-white hover:text-gray-900">
                            Careers
                        </Link>
                        <Link href="/privacy" className="text-sm text-white hover:text-gray-900">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="text-sm text-white hover:text-gray-900">
                            Terms of Service
                        </Link>
                    </div>

                </div>
            </div>
        </footer>
    );
}
