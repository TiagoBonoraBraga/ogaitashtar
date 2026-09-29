interface CustomLogoProps {
    title: string;
}

export default function CustomLogo({ title }: CustomLogoProps) {
    return (
    <>
    <h1 className="font-heading text-xl font-semibold text-foreground">
        {title}
    </h1>
    </>)
}
