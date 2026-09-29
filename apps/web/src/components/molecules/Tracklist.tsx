interface TracklistProps {
    tracks: string[];
}

export default function Tracklist({ tracks }: TracklistProps) {
    return (
        <ol className="divide-y divide-border/60">
            {tracks.map((track, index) => (
                <li key={`${index}-${track}`} className="flex items-center gap-4 rounded-md px-2 py-2.5 transition-colors hover:bg-surface-2">
                    <span className="w-6 shrink-0 text-right text-sm tabular-nums text-muted">{index + 1}</span>
                    <span className="text-sm font-medium text-foreground">{track}</span>
                </li>
            ))}
        </ol>
    );
}
