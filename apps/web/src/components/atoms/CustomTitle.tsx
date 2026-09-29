interface CustomTitleProps {
    title: string;
}

export default function CustomTitle({ title }: CustomTitleProps) {
    return (
        <>
        <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">{title}</h3>
        </>
    )
}
