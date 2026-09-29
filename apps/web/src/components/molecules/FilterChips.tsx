interface FilterOption {
    id: string;
    label: string;
}

interface FilterChipsProps {
    options: FilterOption[];
    value: string;
    onChange: (id: string) => void;
    /** rótulo acessível do grupo */
    label: string;
}

const chipClassName = "cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-primary/40";
const chipActiveClassName = "bg-primary text-primary-foreground";
const chipIdleClassName = "border border-border bg-surface text-muted hover:border-primary hover:text-foreground";

export default function FilterChips({ options, value, onChange, label }: FilterChipsProps) {
    return (
        <div role="group" aria-label={label} className="flex flex-wrap gap-2">
            {options.map((option) => {
                const active = option.id === value;
                return (
                    <button
                        key={option.id}
                        type="button"
                        onClick={() => onChange(option.id)}
                        aria-pressed={active}
                        data-filter-id={option.id}
                        className={`${chipClassName} ${active ? chipActiveClassName : chipIdleClassName}`}
                    >
                        {option.label}
                    </button>
                );
            })}
        </div>
    );
}
