'use client'
import Header from "@/components/header/Header";
import Footer from "@/components/header/Footer";
import Category from "@/components/category";

export default function Entertainment() {
    return (
        <div>
            <Header />  
            <Category categoryName="Entertainment"/>
            <Footer />
        </div>
    );
}