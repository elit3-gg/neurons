import { Navbar } from "~/components/layout/Navbar";
import { Hero } from "~/components/landing/Hero";
import { About } from "~/components/landing/About";
import { Trainer } from "~/components/landing/Trainer";
import { WhyUs } from "~/components/landing/WhyUs";
import { SocialProof } from "~/components/landing/SocialProof";
import { Contact } from "~/components/landing/Contact";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <WhyUs />
      <Trainer />
      <SocialProof />
      <Contact />

      {/* Footer (Simplified for Single Page) */}
      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border/20">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} Neurons Mind Sports. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
