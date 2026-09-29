const videoButtonClassName = "my-0 mx-4 cursor-pointer border-2 border-white bg-transparent py-6 px-8 text-xs uppercase tracking-wider transition-colors hover:bg-white hover:text-black";

export default function BackgroundVideo() {
    return (
        <>
            <main className="flex flex-col justify-between items-center p-24 min-h-screen">
                <div className="flex flex-col items-center py-8 px-0 text-2xl font-medium uppercase tracking-wide text-white">
                    <h1>Ogait Ashtar - O Inverso das Coisas</h1>
                    <div className="flex items-center justify-center">
                        <button className={videoButtonClassName}>Youtube</button>
                        <button className={videoButtonClassName}>Spotify</button>
                    </div>
                    {/* O arquivo deve ficar em apps/web/public/video.mp4 (servido em /video.mp4). */}
                    <video src="/video.mp4"
                           autoPlay
                           loop
                           muted
                           className="absolute top-0 -z-50 w-[100%] h-[80%] object-cover" />
                </div>

            </main>
        </>
    )
}
