import Link from "next/link";

type CustomButtomVariant = "primary" | "secondary";

interface CustomButtomProps {
    link: string;
    label?: string;
    variant?: CustomButtomVariant;
}

const variantClassName: Record<CustomButtomVariant, string> = {
    primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
    secondary: "border border-border bg-surface text-foreground hover:bg-surface-2",
};

export default function CustomButtom({ link, label = "Saiba mais", variant = "primary" }: CustomButtomProps) {
    return (
        <>
            <Link href={link} className={`inline-flex items-center rounded-lg px-3 py-2 text-center text-sm font-medium transition-colors focus:outline-hidden focus:ring-4 focus:ring-primary/40 ${variantClassName[variant]}`}>
                {label}
                <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9" />
                </svg>
            </Link>
        </>
    )
}
