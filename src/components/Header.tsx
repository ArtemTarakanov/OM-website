import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
export default function Header() {
    const [activeSection, setActiveSection] = useState("home");
    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        const sections = document.querySelectorAll("section");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                threshold: 0.5,
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    return (
        <section className="w-full flex items-center justify-between px-20 max-md:px-5 py-2">
            <img src="/images/LogoOm.svg" alt="logotype" className="max-md:max-w-15 h-auto"/>

            <ul className="flex items-center gap-12 max-md:hidden">
                <li
                    className={`font-['Raleway'] font-bold text-sm leading-none tracking-[0.6px] text-[#373A39] ${
                        activeSection === "home" ? "border-b-2 border-[#FCBB08]" : ""
                    }`}
                >
                    <a href="#home">HOME</a>
                </li>

                <li
                    className={`font-['Raleway'] font-bold text-sm leading-none tracking-[0.6px] text-[#373A39] ${
                        activeSection === "about" ? "border-b-2 border-[#FCBB08]" : ""
                    }`}
                >
                    <a href="#about">ABOUT US</a>
                </li>

                <li
                    className={`font-['Raleway'] font-bold text-sm leading-none tracking-[0.6px] text-[#373A39] ${
                        activeSection === "portfolio" ? "border-b-2 border-[#FCBB08]" : ""
                    }`}
                >
                    <a href="#portfolio">PORTFOLIO</a>
                </li>

                <li
                    className={`font-['Raleway'] font-bold text-sm leading-none tracking-[0.6px] text-[#373A39] ${
                        activeSection === "team" ? "border-b-2 border-[#FCBB08]" : ""
                    }`}
                >
                    <a href="#team">OUR TEAM</a>
                </li>

                <li
                    className={`font-['Raleway'] font-bold text-sm leading-none tracking-[0.6px] text-[#373A39] ${
                        activeSection === "blog" ? "border-b-2 border-[#FCBB08]" : ""
                    }`}
                >
                    <a href="#blog">BLOG</a>
                </li>

                <li
                    className={`font-['Raleway'] font-bold text-sm leading-none tracking-[0.6px] text-[#373A39] ${
                        activeSection === "contact" ? "border-b-2 border-[#FCBB08]" : ""
                    }`}
                >
                    <a href="#contact">CONTACT</a>
                </li>
            </ul>

            <button
                className = "md:hidden"
                onClick={()=>setIsOpen(!isOpen)}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor"
                     className="bi bi-list" viewBox="0 0 16 16">
                    <path fillRule="evenodd"
                          d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"/>
                </svg>
            </button>

            <AnimatePresence mode="wait">
            {isOpen&&(
            <motion.div
                initial = {{opacity: 0, y:0}}
                animate={{opacity:1, y:10}}
                exit={{opacity: 0, y:0}}
                className = "bg-amber-50 flex left-0 absolute w-full top-13 items-center justify-center py-7 shadow-sm">
                <ul className="flex flex-col justify-between gap-7 grid grid-cols-2 text-center">
                    <li
                        className={`font-['Raleway'] font-bold text-sm leading-none tracking-[0.6px] text-[#373A39] ${
                            activeSection === "home" ? "border-b-2 border-[#FCBB08]" : ""
                        }`}
                    >
                        <a href="#home">HOME</a>
                    </li>

                    <li
                        className={`font-['Raleway'] font-bold text-sm leading-none tracking-[0.6px] text-[#373A39] ${
                            activeSection === "about" ? "border-b-2 border-[#FCBB08]" : ""
                        }`}
                    >
                        <a href="#about">ABOUT US</a>
                    </li>

                    <li
                        className={`font-['Raleway'] font-bold text-sm leading-none tracking-[0.6px] text-[#373A39] ${
                            activeSection === "portfolio" ? "border-b-2 border-[#FCBB08]" : ""
                        }`}
                    >
                        <a href="#portfolio">PORTFOLIO</a>
                    </li>

                    <li
                        className={`font-['Raleway'] font-bold text-sm leading-none tracking-[0.6px] text-[#373A39] ${
                            activeSection === "team" ? "border-b-2 border-[#FCBB08]" : ""
                        }`}
                    >
                        <a href="#team">OUR TEAM</a>
                    </li>

                    <li
                        className={`font-['Raleway'] font-bold text-sm leading-none tracking-[0.6px] text-[#373A39] ${
                            activeSection === "blog" ? "border-b-2 border-[#FCBB08]" : ""
                        }`}
                    >
                        <a href="#blog">BLOG</a>
                    </li>

                    <li
                        className={`font-['Raleway'] font-bold text-sm leading-none tracking-[0.6px] text-[#373A39] ${
                            activeSection === "contact" ? "border-b-2 border-[#FCBB08]" : ""
                        }`}
                    >
                        <a href="#contact">CONTACT</a>
                    </li>
                </ul>
            </motion.div>
           )}
            </AnimatePresence>
        </section>
    );
}