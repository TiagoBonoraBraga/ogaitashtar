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
            {/* compensa a altura do menu flutuante (top-4 + h-14) */}
            <div className="pt-20">
                {children}
            </div>
            <Footer />
        </>
    )
}
