import BestSelling from "@/components/home/BestSelling";
import BrowseCategories from "@/components/home/BrowseCategories";
import CategorySidebar from "@/components/home/CategorySidebar";
import ExploreProducts from "@/components/home/ExploreProducts";
import FlashSales from "@/components/home/FlashSales";
import HeroSlider from "@/components/home/HeroSlider";
import MusicBanner from "@/components/home/MusicBanner";
import NewArrival from "@/components/home/NewArrival";
import Services from "@/components/home/Services";

export default function Home() {
  return (
    <div>
      <section className="container-x">
        <div className="flex flex-col lg:flex-row">
          <CategorySidebar />
          <div className="min-w-0 flex-1 pb-6 lg:pt-10 lg:pb-0 lg:pl-11">
            <HeroSlider />
          </div>
        </div>
      </section>

      <FlashSales />
      <BrowseCategories />
      <BestSelling />
      <MusicBanner />
      <ExploreProducts />
      <NewArrival />
      <Services />
    </div>
  );
}