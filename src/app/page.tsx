import Banner from "@/components/home/Banner";
import CategorySection from "@/components/home/CategorySection";
import FrontendLayout from "@/components/layouts/FrontendLayout";

export default function Home() {
  return (
    <FrontendLayout>
      <div className="mt-8">
        <Banner />
        <CategorySection />
      </div>
    </FrontendLayout>
  );
}
