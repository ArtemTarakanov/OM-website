export default function Price() {
    const cards = [
        {
            title: "Basic",
            price: 290,
            features: [
                "1 Logo Design",
                "1 Website Design",
                "1 Domain Free",
                "3 Month License",
                "1 GB Storage"
            ]
        },
        {
            title: "Starter",
            price: 500,
            features: [
                "2 Logo Design",
                "2 Website Design",
                "1 Domain Free",
                "6 Month License",
                "1 GB Storage"
            ]
        },
        {
            title: "Professional",
            price: 1500,
            features: [
                "3 Logo Design",
                "3 Website Design",
                "2 Domain Free",
                "12 Month License",
                "2 GB Storage"
            ]
        }
    ];

    return (
        <section className="bg-[#F6F8FA] w-full py-38 max-md:py-10 px-33 max-md:px-4 flex flex-col gap-22">
            <div className="flex flex-col gap-3 max-md:gap-1">
                <h2 className="font-['Montserrat'] font-bold text-6xl max-md:text-4xl leading-18.75 tracking-[-1.65px] text-[#242121]">
                    Pricing Plans
                </h2>

                <svg
                    width="60"
                    height="4"
                    viewBox="0 0 60 4"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <rect width="60" height="4" fill="#FCBB08" />
                </svg>
            </div>

            <div className="flex justify-between gap-8 max-md:flex-col">
                {cards.map((card, index) => (
                    <div
                        key={index}
                        className="bg-white flex-1 py-10 px-8 min-h-[580px] flex flex-col"
                    >
                        <h3 className="font-['Open_Sans'] font-bold text-sm text-[#242121]">
                            {card.title}
                        </h3>

                        <div className="flex justify-center mt-8">
                            <span className="text-4xl">$</span>
                            <span className="font-['Open_Sans'] font-light text-7xl">
                                {card.price}
                            </span>
                        </div>

                        <div className="flex flex-col gap-6 items-center mt-14">
                            {card.features.map((feature, i) => (
                                <p
                                    key={i}
                                    className="font-['Open_Sans'] font-light text-base text-[#6B6B6B]"
                                >
                                    {feature}
                                </p>
                            ))}
                        </div>

                        <button className="mt-auto pt-16 font-['Montserrat'] font-bold text-sm tracking-[2px] text-[#242121]">
                            CHOOSE PLAN
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}