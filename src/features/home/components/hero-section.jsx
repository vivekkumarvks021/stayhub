import Image from "next/image";
import HotelSearchForm from "./hotel-search-form";

export default function HeroSection() {
  return (
    <section>
      <div className="relative isolate overflow-hidden">
        <Image
          src="/images/home/hero.png"
          alt="Beautiful coastal resort"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />

        <div className="relative mx-auto flex min-h-[360px] max-w-7xl flex-col justify-center px-4 pb-12 md:min-h-[420px] md:px-6">
          <div className="max-w-2xl space-y-4 text-white">
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Find your perfect stay.
            </h1>

            <p className="text-base text-white/90 md:text-lg">
              Explore handpicked hotels and resorts for every journey.
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-10 max-w-7xl px-4 md:px-6">
        <HotelSearchForm />
      </div>
    </section>
  );
}
