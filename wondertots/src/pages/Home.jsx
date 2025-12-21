import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import Programs from "../sections/Programs";
import Contact from "../sections/Contact";
import Footer from "../components/Footer";
import Gallery from "../sections/Gallery";
import Testimonials from "../sections/Testimonials";
import About from "../sections/About";

export default function Home() {
    return (
        <>
            <div className="relative overflow-hidden bg-gradient-to-r from-pink-100 via-pink-50 to-sky-50">
                <Navbar />
                <Hero />
                <About />
                <Programs />
                <Gallery />
                <Testimonials />
                <Contact />
                <Footer />

            </div>
        </>
    );
}
