import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ExploreYacht from "@/components/ExploreYacht";
import Packages from "@/components/Packages";
import Gallery from "@/components/Gallery";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <ExploreYacht />
      <Packages />
      <Gallery />
      <BookingForm />
      <Footer />
    </div>
  );
};

export default Index;
