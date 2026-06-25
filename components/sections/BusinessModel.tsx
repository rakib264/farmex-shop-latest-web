import SectionLabel from "@/components/ui/SectionLabel";

const streams = [
  {
    title: "Farm Fresh Direct",
    copy: "Farmers meet retailers directly, fresh produce, seamless transactions, zero exploitation.",
    metric: "10% on every clean transaction",
  },
  {
    title: "Retail Supply Revolution",
    copy: "15% commission on every partner farm. We manage, we sell, we deliver.",
    metric: "15% partner farm commission",
  },
  {
    title: "Tech-Driven Services",
    copy: "We don't just grow food, we grow data. Farms generate intelligence for paid tools and training.",
    metric: "Data monetization layer",
  },
];

export default function BusinessModel() {
  return (
    <section id="business-model" className="section-shell bg-soil">
      <div className="mx-auto w-full max-w-7xl">
        <SectionLabel>BUSINESS MODEL</SectionLabel>
        <h2 className="section-title mt-4">Farmex Connects Rooftop Farms to Doorsteps</h2>
        <p className="section-copy mt-4">
          Cutting middlemen, ensuring freshness, and earning 10% on every clean transaction.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {streams.map((stream) => (
            <article key={stream.title} className="rounded-2xl border border-leaf/20 bg-canopy/50 p-6">
              <p className="font-display text-2xl text-mist">{stream.title}</p>
              <p className="mt-3 text-fog">{stream.copy}</p>
              <p className="mt-5 font-mono text-xs uppercase tracking-[0.15em] text-solar">{stream.metric}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
