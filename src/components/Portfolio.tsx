export default function Portfolio() {
    return(
        <section id="portfolio" className="w-full py-38 max-md:py-10 px-33 max-md:px-4 bg-[#FFFFFF] flex flex-col gap-22 max-md:gap-6 border-b border-[#FCBB08]">
            <div className = "flex flex-col gap-3 max-md:gap-1">
                <h2 className="font-['Montserrat'] font-bold text-6xl max-md:text-4xl leading-18.75 tracking-[-1.65px] text-[#242121]">Portfolio</h2>
                <svg width="60" height="4" viewBox="0 0 60 4" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="60" height="4" fill="#FCBB08"/>
                </svg>
            </div>

            <div className="grid grid-cols-4 max-md:grid-cols-2 max-md:order-1">
                <div className = "flex flex-col gap-6 max-md:gap-3">
                    <img className="rounded-md object-cover max-w-[343px] max-h-[494px] max-md:aspect-[3/4]" src="/images/image1.jpg" alt="1"/>
                    <img className="rounded-md object-cover max-w-[343px] max-h-[395px] max-md:aspect-[3/4]" src="/images/image2.jpg" alt="2"/>
                </div>

                <div className = "flex flex-col gap-6 max-md:gap-3 max-md:hidden">
                    <img className="rounded-md object-cover max-w-[343px] max-h-[288px] object-cover" src="/images/image3.png" alt="3"/>
                    <img className="rounded-md object-center object-cover max-w-[343px] max-h-[288px]" src="/images/image4.jpg" alt="4"/>
                    <img className="rounded-md object-cover max-w-[343px] max-h-[292px]" src="/images/image5.jpg" alt="5"/>
                </div>

                <div className = "flex flex-col gap-6 max-md:gap-3 max-md:order-2">
                    <img className="rounded-md object-cover max-w-[343px] max-h-[367px] max-md:aspect-[3/4]" src="/images/image6.jpg" alt="6"/>
                    <img className="rounded-md object-cover max-w-[343px] max-h-[523px] max-md:aspect-[3/4]" src="/images/image7.jpg" alt="7"/>
                </div>

                <div className = "flex flex-col gap-6 max-md:gap-3 max-md:hidden">
                    <img className="rounded-md object-cover object-center max-w-[343px] max-h-[318px]" src="/images/image8.jpg" alt="8"/>
                    <img className="rounded-md object-cover max-w-[343px] max-h-[572px]" src="/images/image9.jpg" alt="9"/>
                </div>


                </div>


        </section>
    )
}