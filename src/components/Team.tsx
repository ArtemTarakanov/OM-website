
export default function Team(){
    const cards = [
        {
            image: "/images/personCard1.jpg",
            name: "МАКС",
            role: "CEO"
        },
        {
            image: "/images/personCard2.jpg",
            name: "АНЯ",
            role: "Co-Founder"
        },
        {
            image: "/images/personCard3.jpg",
            name: "МИЛА",
            role: "Designer"
        },

    ]

    return(
        <section className="w-full py-38 max-md:py-10 px-33 max-md:px-4 flex flex-col gap-22">
            <div className = "flex flex-col gap-3 max-md:gap-1">
                <h2 className="font-['Montserrat'] font-bold text-6xl max-md:text-4xl leading-18.75 tracking-[-1.65px] text-[#242121]">Our Team</h2>
                <svg width="60" height="4" viewBox="0 0 60 4" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="60" height="4" fill="#FCBB08"/>
                </svg>
            </div>
            <div className = "flex justify-between  max-md:gap-6 overflow-x-auto scrollbarWidth: 'none', msOverflowStyle: 'none' w-full hide-scrollbar">
                {cards.map((item, index)=>
                    (
                        <div className="flex flex-col gap-10 max-md:gap-4" key={index}>
                            <img className = "rounded-md max-w-[370px] max-h-[520px] max-md:max-w-[280px] max-md:max-h-[480px] max-md:min-h-[420px]" src={item.image} alt="person"/>

                            <div className = "flex flex-col gap-3 max-md:gap-1 items-center">
                                <p className = "font-['Montserrat'] font-bold text-sm text-[#333333]">{item.name}</p>
                                <p className = "font-['Open_Sans'] font-light text-xs text-[#373A39]">{item.role}</p>
                            </div>
                        </div>
                    ))}
            </div>


        </section>
    )
}
