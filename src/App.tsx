
import './App.css'
import Header from "./components/Header.tsx";
import Hero from "./components/Hero.tsx";
import About from "./components/About.tsx";
import Expertise from "./components/Expertise.tsx";
import Magic from "./components/Magic.tsx";
import Portfolio from "./components/Portfolio.tsx";
import Citate from "./components/Citate.tsx";
import Video from "./components/Video.tsx";
import Indicator from "./components/Indicator.tsx";
import Team from "./components/Team.tsx";
import Price from "./components/Price.tsx";
import Brands from "./components/Brands.tsx";
import Footer from "./components/Footer.tsx";
function App() {

  return (
    <>
      <Header />
      <Hero/>
      <About/>
      <Expertise/>
      <Magic/>
      <Portfolio/>
      <Citate/>
      <Video/>
      <Indicator/>
     <Team/>
     <Price/>
     <Brands/>
     <Footer/>
    </>
  )
}

export default App
