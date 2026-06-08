export default function Hero(){
    return(
        <section className = "bg-[url('/images/backgroundOm.jpg')] max-md:bg-[url('/images/backgroundOmMobile.png')] bg-cover bg-center w-full h-screen flex flex-col items-center justify-center gap-4">
            <h1 className = "font-['Montserrat'] font-medium text-7xl max-md:text-[46px] text-center text-white">O...MARKETING</h1>
            <h2 className="max-md:bg-white/10 max-md:backdrop-blur-md max-md:px-3 max-md:py-2 max-md:rounded-xl
            max-md:font-['Montserrat'] font-bold text-base max-md:text-sm tracking-[2.74px] text-center text-[#FCBB08]">DIGITAL MARKETING AGENCY</h2>
        </section>

    )
}