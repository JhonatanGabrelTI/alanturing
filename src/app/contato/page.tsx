import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function ContatoPage() {
  return (
    <main className="flex flex-col min-h-screen bg-dark-900 pt-24">
      <Navbar />
      <div className="py-10">
        <ContactSection />
      </div>
      <Footer />
    </main>
  );
}
