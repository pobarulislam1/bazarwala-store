import Banner from "@/components/home/Banner";
import FrontendLayout from "@/components/layouts/FrontendLayout";


export default function Home() {
  return (
    <FrontendLayout>
      <div className="mt-8">
        <Banner />
      </div>
    </FrontendLayout>
  );
}
