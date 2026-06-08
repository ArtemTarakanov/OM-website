export default function About(){
    return(
        <section id="about" className="bg-[#F6F8FA] w-full h-auto py-38 max-md:py-10 px-33 max-md:px-4 flex max-md:flex-col md:items-center justify-between max-md:gap-5">
            <div className = "flex flex-col gap-3 max-md:gap-1">
                <h2 className="font-['Montserrat'] font-bold text-6xl max-md:text-4xl leading-18.75 tracking-[-1.65px] text-[#242121]">About Us</h2>
                <svg width="60" height="4" viewBox="0 0 60 4" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="60" height="4" fill="#FCBB08"/>
                </svg>

            </div>

            <div className = "flex flex-col gap-3">
                <p className="font-['Inter'] font-light text-sm max-md:text-xs leading-6 max-w-212">Практика показывает, что большие продажи далеко не всегда зависят от того, сколько вы потратите на продвижение сайта и рекламную кампанию. Значительно сильнее конечный результат зависит от правильной организации кампании. Мы достигаем максимальной эффективности и помогаем сберечь бюджеты наших клиентов, используя стратегический интернет-маркетинг.</p>
                <p className="font-['Inter'] font-light text-sm max-md:text-xs leading-6 max-w-212">Определяем цели продвижения — что наш клиент хочет получить, когда работа будет сделана. Проводим маркетинговые исследования рынка, целевой аудитории, конкурентной среды. При разработке стратегии учитываем все имеющиеся данные.</p>
            </div>
        </section>
    )
}