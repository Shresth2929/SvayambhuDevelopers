import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Projects from "../components/Projects";
import Moto from "../components/Moto";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Reviews from "../components/Reviews";
import CallButton from "../components/CallButton";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
     
      <Services />
      <Projects/>

      <Reviews showArrows={true}/>
   
      <Contact/>
      <Footer/>
      <CallButton/>

    </>
  );
};

export default Home;
