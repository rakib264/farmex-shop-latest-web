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
    <section id="business-model" className="section-shell bg-background">
      <div className="section-container">
        <SectionLabel>BUSINESS MODEL</SectionLabel>
        <h2 className="section-title mt-4">Farmex Connects Rooftop Farms to Doorsteps</h2>
        <p className="section-copy mt-4">
          Cutting middlemen, ensuring freshness, and earning 10% on every clean transaction.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-5">
          {streams.map((stream) => (
            <article key={stream.title} className="surface-interactive flex flex-col p-6">
              <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">{stream.title}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">{stream.copy}</p>
              <p className="mt-6 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-chart-3">{stream.metric}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
