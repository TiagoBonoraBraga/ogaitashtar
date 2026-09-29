interface CustomH3Props {
    name: string;
}

export default function CustomH3({ name }: CustomH3Props) {
    return (
        <>
            <h3 className="flex justify-center items-center py-2 mt-2">{name}</h3>
        </>
    )
}
