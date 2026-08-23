import { Container } from "@/components/common/Container";
import { trustStats } from "@/data/trust";

export function TrustStrip() {
  return (
    <section className="border-b border-sand bg-porcelain" aria-label="Salon highlights">
      <Container className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-4 sm:gap-6">
        {trustStats.map((stat) => (
          <div key={stat.label} className="text-center sm:text-left">
            <p className="font-display text-3xl text-espresso">{stat.value}</p>
            <p className="mt-1 text-xs tracking-wide text-taupe">{stat.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
