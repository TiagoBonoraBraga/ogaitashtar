interface CustomH1Props {
    title: string;
}

export default function CustomH1({ title }: CustomH1Props) {
    return (
        <>
        <h1 className="font-heading text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            {title}
        </h1>
        </>
    )
}
