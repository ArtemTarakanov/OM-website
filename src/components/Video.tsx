export default function Video() {
    return (
        <section className="w-full">
            <video
                className="w-full max-h-80 object-cover"
                src="/videos/video1.mp4"
                autoPlay
                muted
                loop
                playsInline
            />
        </section>
    )
}