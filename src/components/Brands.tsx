export default function Brands() {
    const brands = [
        {
            src: "/images/brand1.png",
            mobileWidth: "140px",
        },
        {
            src: "/images/brand2.png",
            mobileWidth: "180px",
        },
        {
            src: "/images/brand3.png",
            mobileWidth: "120px",
        },
        {
            src: "/images/brand4.png",
            mobileWidth: "150px",
        },
        {
            src: "/images/brand5.png",
            mobileWidth: "160px",
        },
    ];

    return (
        <section className="px-33 py-15 max-md:py-8 max-md:px-4 flex gap-13 items-center w-full justify-between max-md:justify-start max-md:overflow-x-auto hide-scrollbar">
            {brands.map((brand, index) => (
                <img
                    key={index}
                    src={brand.src}
                    alt={`brand-${index + 1}`}
                    className="shrink-0 object-contain h-[80px] max-md:h-auto"
                    style={{
                        width: brand.mobileWidth,
                    }}
                />
            ))}
        </section>
    );
}