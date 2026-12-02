'use client'
import Header from "@/components/header/Header";
import Footer from "@/components/header/Footer";
import Category from "@/components/category";

export default function Uttarakhand() {
    return (
        <div>
            <Header />  
            <Category categoryName="Uttarakhand"/>
            <Footer />
        </div>
    );
}