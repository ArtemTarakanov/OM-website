export default function Indicator(){
    const indicators = [
        {
          number: 305,
          description: "Web Designs"
        },
        {
            number: 220,
            description: "Logo Designs"
        },
        {
            number: 52,
            description: "Print Designs"
        },
        {
            number: 88,
            description: "Mobile Apps"
        },

    ]
    return(
        <section className="w-full h-auto py-38 max-md:py-10 px-33 max-md:px-4 flex items-center justify-around max-md:grid max-md:grid-cols-2 max-md:gap-6 border-b border-[#FCBB08]">
            {indicators.map((item, index) => (
                <div key={index} className = "flex flex-col gap-2">
                    <span className = "font-['Montserrat'] font-bold text-6xl max-md:text-4xl text-[#242121] text-center">{item.number}</span>
                    <p className="font-['Open_Sans'] font-normal text-sm max-md:text-xs text-[#333333] text-center">{item.description}</p>
                </div>
            ))}
        </section>
    )
}