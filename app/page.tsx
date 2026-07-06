import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Ambiance from "@/components/Ambiance";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Reservation from "@/components/Reservation";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Ambiance />
      <Menu />
      <Gallery />
      <Reservation />
      <Testimonials />
      <Location />
      <Footer />
    </main>
  );
}
