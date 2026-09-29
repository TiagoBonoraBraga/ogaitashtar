interface CustomTagProps {
    label: string;
}

export default function CustomTag({ label }: CustomTagProps) {
    return (
        <span className="inline-flex items-center rounded-full border border-border bg-surface/70 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
            {label}
        </span>
    )
}
