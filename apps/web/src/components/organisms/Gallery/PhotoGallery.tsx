import { useCallback, useState } from "react";
import FilterChips from "../../molecules/FilterChips";
import Lightbox from "../../molecules/Lightbox";
import PhotoTile from "../../molecules/PhotoTile";
import type { GalleryCategory, GalleryCategoryId, GalleryPhoto } from "@/types/gallery";

interface PhotoGalleryProps {
    photos: GalleryPhoto[];
    categories: GalleryCategory[];
}

const ALL = "all";

export default function PhotoGallery({ photos, categories }: PhotoGalleryProps) {
    const [activeCategory, setActiveCategory] = useState<string>(ALL);
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const visiblePhotos = activeCategory === ALL ? photos : photos.filter((photo) => photo.category === activeCategory);
    const labelOf = (id: GalleryCategoryId) => categories.find((category) => category.id === id)?.label ?? id;

    const changeCategory = (id: string) => {
        setActiveCategory(id);
        setOpenIndex(null);
    };

    const closeLightbox = useCallback(() => setOpenIndex(null), []);
    const navigateLightbox = useCallback((index: number) => setOpenIndex(index), []);

    const openPhoto = openIndex === null ? null : visiblePhotos[openIndex];

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <FilterChips
                    label="Filtrar fotos por categoria"
                    options={[{ id: ALL, label: "Todas" }, ...categories]}
                    value={activeCategory}
                    onChange={changeCategory}
                />
                <p className="text-sm text-muted" aria-live="polite">
                    {visiblePhotos.length} {visiblePhotos.length === 1 ? "foto" : "fotos"}
                </p>
            </div>

            <ul className="mt-8 columns-2 gap-4 sm:columns-3 lg:columns-4">
                {visiblePhotos.map((photo, index) => (
                    <li key={photo.src} className="mb-4 break-inside-avoid" data-photo-index={index}>
                        <PhotoTile photo={photo} categoryLabel={labelOf(photo.category)} onOpen={() => setOpenIndex(index)} />
                    </li>
                ))}
            </ul>

            {openIndex !== null && openPhoto && (
                <Lightbox
                    photos={visiblePhotos}
                    index={openIndex}
                    categoryLabel={labelOf(openPhoto.category)}
                    onClose={closeLightbox}
                    onNavigate={navigateLightbox}
                />
            )}
        </div>
    );
}
