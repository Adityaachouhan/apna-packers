import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import CoverageSection from "@/components/CoverageSection";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main>
            <Navbar />
            <HeroSection />
            <ServicesSection />
            <WhyChooseUs />
            <Testimonials />
            <CoverageSection />
            <QuoteForm />
            <Footer />
        </main>
    );
}
