import type { ReactNode } from "react";

interface CardProps {
    children: ReactNode;
}

export default function Card({ children }: CardProps) {
    return (
        <>
            <section className="flex flex-wrap justify-center items-center p-20  ss:p-5 gap-5">
                {children}
            </section>
        </>
    )
}
