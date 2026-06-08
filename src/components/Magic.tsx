export default function Magic(){
    return(
        <section className="bg-[#F6F8FA] w-full max-h-screen flex">
            <img className="w-1/2 max-h-screen object-cover max-md:hidden" src="/images/backgroundMagicOm.jpg" alt="Dog"/>

            <div className="h-auto py-38 max-md:py-10 px-33 max-md:px-4 flex flex-col gap-16 max-md:gap-6 md:justify-center">
                <div className = "flex flex-col gap-3 max-md:gap-1">
                    <h2 className="max-w-100 leading-18.75 font-['Montserrat'] font-bold text-6xl max-md:text-4xl tracking-[-1.65px] text-[#242121]">Let’s make magic.</h2>
                    <svg width="60" height="4" viewBox="0 0 60 4" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="60" height="4" fill="#FCBB08"/>
                    </svg>
                </div>

                <div className="flex flex-col gap-6 max-md:gap-3">
                    <p className="font-['Open_Sans'] font-light text-base max-md:text-sm leading-6 text-[#373A39]">Маркетинговое агентство MGN: полный комплекс маркетинговых, рекламных и дизайнерских услуг в Харькове и Украине: маркетинговые исследования рынков, товаров, потребителей, планирование комплекса маркетинга, реклама, проведение рекламных кампаний, брендинг, рекламный дизайн, pr.</p>
                    <p className="font-['Open_Sans'] font-light text-base leading-6 max-md:text-sm text-[#373A39]">Нами накоплен немалый опыт работы в реальном бизнесе, в самых различных отраслях – от недвижимости до аптечного и медицинского бизнеса. Мы не просто беремся решать задачи наших клиентов, мы сами вышли из бизнес-среды и понимаем суть бизнес-процессов.</p>
                    <p className="font-['Open_Sans'] font-light text-base leading-6 max-md:text-sm text-[#373A39]">Мы говорим с бизнесом на одном языке!</p>
                </div>
            </div>

        </section>
    )
}