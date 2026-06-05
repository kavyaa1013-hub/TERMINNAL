import AnnouncementBanner from "@/components/AnnouncementBanner";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductFinder from "@/components/ProductFinder";
import NewArrivals from "@/components/NewArrivals";
import BestSellers from "@/components/BestSellers";
import BrandStory from "@/components/BrandStory";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <AnnouncementBanner />
      <Header />
      <Hero />
      <ProductFinder />
      <NewArrivals />
      <BestSellers />
      <BrandStory />
      <Newsletter />
      <Footer />
    </main>
  );
}
