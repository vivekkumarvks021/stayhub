import { Hotel, Waves, House, Building2 } from "lucide-react";
import Link from "next/link";

const propertyTypes = [
  {
    id: "hotel",
    name: "Hotels",
    description: "Comfortable and convenient stays",
    icon: Hotel,
  },
  {
    id: "resort",
    name: "Resorts",
    description: "Relaxing holiday experiences",
    icon: Waves,
  },
  {
    id: "villa",
    name: "Villas",
    description: "Private and spacious stays",
    icon: House,
  },
  {
    id: "apartment",
    name: "Apartments",
    description: "Feel at home, anywhere",
    icon: Building2,
  },
];

export default function PropertyTypes() {
  return (
    <section
      id="property-types"
      className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6"
    >
      <div className="mb-6 space-y-1">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
          Browse by property type
        </h2>

        <p className="text-sm text-muted-foreground">
          Find the perfect stay for your trip.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {propertyTypes.map(({ id, name, description, icon: Icon }) => (
          <Link
            key={id}
            href={{
              pathname: "/hotels",
              query: {
                propertyType: id,
              },
            }}
            className="group rounded-xl border bg-card p-5 transition-all hover:border-primary/50 hover:shadow-md"
          >
            <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="size-6" />
            </div>

            <h3 className="text-lg font-semibold">{name}</h3>

            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
