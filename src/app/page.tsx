import BasicCarousel from "@/components/BasicCarousel";
import PremiumCarousel from "@/components/PremiumCarousel";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center gap-20 py-20">
      <section className="w-full max-w-5xl px-6">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Basic Carousel (Before)
        </h1>
        <BasicCarousel />
      </section>

      <section className="w-full max-w-5xl px-6">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Premium Carousel (After)
        </h1>
        <PremiumCarousel />
      </section>
    </main>
  );
}
