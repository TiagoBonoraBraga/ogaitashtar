import type { ReactNode } from "react";
import Header from "@/components/organisms/Layout/Header";
import Footer from "../organisms/Layout/Footer";

interface LayoutProps {
    children: ReactNode;
}

export default function Layout({ children }: LayoutProps){
    return (
        <>
      
            <Header />
            {children}
            <Footer />
      
        </>
    )
}
