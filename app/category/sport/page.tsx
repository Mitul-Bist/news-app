'use client'
import Header from "@/components/header/Header";
import Footer from "@/components/header/Footer";
import Category from "@/components/category";

export default function Sport() {
    return (
        <div>
            <Header />  
            <Category categoryName="Sport"/>
            <Footer /> 
        </div>
    );
}