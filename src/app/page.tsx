import { BothSides } from "@/components/landing/both-sides";
import { Closing } from "@/components/landing/closing";
import { Faq } from "@/components/landing/faq";
import { Fees } from "@/components/landing/fees";
import { Gallery } from "@/components/landing/gallery";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Route } from "@/components/landing/route";
import { Statement } from "@/components/landing/statement";
import { Header } from "@/components/layout/header";
import { ColumnWipe } from "@/components/motion/column-wipe";

export default function LandingPage() {
  return (
    <>
      <Header />
      <main id="main" className="relative z-10 bg-paper">
        <Hero />
        <Statement />
        <HowItWorks />
        <ColumnWipe />
        <Route />
        <BothSides />
        <Gallery />
        <Fees />
        <Faq />
      </main>
      <Closing />
    </>
  );
}
