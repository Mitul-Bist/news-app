'use client'
import Header from "@/components/header/Header";
import Footer from "@/components/header/Footer";
import Category from "@/components/category";

export default function India() {
    return (
        <div>
            <Header />  
            <Category categoryName="India"/>
            <Footer />
        </div>
    );
}