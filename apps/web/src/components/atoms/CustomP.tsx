interface CustomPProps {
    description: string;
}

export default function CustomP({ description }: CustomPProps) {
    return (
        <>
        <p className="mb-10 font-normal flex text-justify ss:ss:text-justify justify-start px-1 py-1">{description}</p>
        </>
    )
}
