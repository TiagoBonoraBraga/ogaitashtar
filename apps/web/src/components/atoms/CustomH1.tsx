interface CustomH1Props {
    title: string;
}

export default function CustomH1({ title }: CustomH1Props) {
    return (
        <>
        <h1  className="py-10 text- white-500 text-8xl ss:text-4xl font-bold ss:flex ss:justify-center ss:items-center ">
            {title}          
        </h1>
        </>
    )
}
