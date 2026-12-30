import Image from "next/image";
import Link from "next/link";
const destinations = [
  {
    id: 1,
    name: "Goa",
    image: "/images/destinations/goa.png",
  },
  {
    id: 2,
    name: "Jaipur",
    image: "/images/destinations/jaipur.png",
  },
  {
    id: 3,
    name: "Udaipur",
    image: "/images/destinations/udaipur.png",
  },
  {
    id: 4,
    name: "Manali",
    image: "/images/destinations/manali.png",
  },
];

export default function PopularDestinations() {
  return (
    <section
      id="destinations"
      className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6"
    >
      <div className="mb-5 space-y-1">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
          Explore popular destinations
        </h2>

        <p className="text-sm text-muted-foreground">
          Discover your next favourite place.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {destinations.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>
    </section>
  );
}

function DestinationCard({ destination }) {
  return (
    <Link
      href={{
        pathname: "/hotels",
        query: {
          destination: destination.name,
        },
      }}
      className="group relative block aspect-[16/10] overflow-hidden rounded-xl"
    >
      <Image
        src={destination.image}
        alt={destination.name}
        fill
        sizes="(max-width: 1024px) 50vw, 25vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

      <h3 className="absolute bottom-4 left-4 text-xl font-semibold text-white">
        {destination.name}
      </h3>
    </Link>
  );
}
