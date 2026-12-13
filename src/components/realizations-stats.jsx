import * as React from 'react';
import { ShieldCheck, Truck, Users, HardHat } from 'lucide-react';
import Typography from './Typography/typography';
import StatsCards from './stats-cards';

const stats = [
  {
    icon: ShieldCheck,
    value: '10+',
    label: 'LAT DOŚWIADCZENIA',
    description: 'Ponad dekada skutecznych realizacji dla klientów w Małopolsce.',
  },
  {
    icon: Truck,
    value: '250+',
    label: 'ZREALIZOWANYCH PROJEKTÓW',
    description: 'Z sukcesem zamknięte inwestycje ziemne i transportowe.',
  },
  {
    icon: Users,
    value: '20+',
    label: 'SPECJALISTÓW W ZESPOLE',
    description: 'Wykwalifikowana kadra gotowa do działania.',
  },
  {
    icon: HardHat,
    value: '100%',
    label: 'BEZPIECZEŃSTWO',
    description: 'Działamy zgodnie z najwyższymi standardami BHP.',
  },
];

const RealizationsStats = () => {
  return (
    <section className="bg-[var(--color-white)] shadow-[var(--box-shadow)]">
      <div className="grid gap-5 lg:grid-cols-[minmax(280px,0.95fr)_minmax(0,3fr)]">
        <div className="py-[var(--space-5)]">
          <Typography
            variant="text"
            className="mb-4 text-[12px] font-extrabold uppercase leading-none text-[var(--color-primary)]"
          >
            Doświadczenie, na które możesz liczyć
          </Typography>

          <Typography
            variant="h3"
            className="mb-6 max-w-[280px] text-[34px] font-extrabold leading-[1.08] text-[var(--color-primary-text)]"
          >
            Dostarczamy jakość, której możesz zaufać.
          </Typography>

          <Typography
            variant="text"
            className="max-w-[300px] text-[15px] leading-[1.7] text-[var(--color-muted-text)]"
          >
            Od ponad dekady realizujemy projekty dla firm budowlanych,
            deweloperów i inwestorów prywatnych. Stawiamy na bezpieczeństwo,
            terminowość i nowoczesny sprzęt.
          </Typography>

        </div>

        <StatsCards items={stats} />
      </div>
    </section>
  );
};

export default RealizationsStats;
