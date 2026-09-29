interface CustomLogoProps {
    title: string;
}

export default function CustomLogo({ title }: CustomLogoProps) {
    return (
    <>
    <h1 className="dark:text-white-500">
        {title}
    </h1>
    </>)
}
