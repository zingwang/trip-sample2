import Hero from "@/components/Hero";
import Location from "@/components/Location";
import Facilities from "@/components/Facilities";
import Dining from "@/components/Dining";
import Recommend from "@/components/Recommend";
import Closing from "@/components/Closing";
import Footer from "@/components/Footer";
import WaveDivider from "@/components/WaveDivider";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <WaveDivider variant={1} color="var(--surface)" />
        <Location />
        <WaveDivider variant={2} color="var(--background)" flip />
        <Facilities />
        <WaveDivider variant={3} color="var(--surface)" />
        <Dining />
        <WaveDivider variant={1} color="var(--background)" flip />
        <Recommend />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
