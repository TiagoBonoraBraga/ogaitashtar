interface CustomNameProps {
    name: string;
}

export default function CustomName({ name }: CustomNameProps) {
    return (
        <>
        <h1 className="flex justify-center items-center ml-3 font-bold">{name}</h1>
        </>
    )
}
