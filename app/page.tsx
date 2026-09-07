import Navbar from "@/components/Navbar";
import {
  BusinessModel,
  CTA,
  Footer,
  Hero,
  HowItWorks,
  Impact,
  MarketSize,
  Partners,
  Problem,
  Solution,
  Team,
  Technology,
  Traction,
} from "@/components/sections";

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Technology />
        <HowItWorks />
        <MarketSize />
        <BusinessModel />
        <Team />
        <Impact />
        <Partners />
        <Traction />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
