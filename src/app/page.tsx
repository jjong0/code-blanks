import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <div className="home-top">
        <SiteHeader />
        <Hero />
      </div>
      <SiteFooter />
    </>
  );
}
