import * as React from 'react';
import { Link } from 'gatsby';
import {
  ArrowRight,
  Axe,
  BadgeHelp,
  Pickaxe,
  Truck,
  Workflow,
} from 'lucide-react';
import Typography from './Typography/typography';

const items = [
  {
    icon: Pickaxe,
    title: 'Prace ziemne',
    description: 'Wykopy, niwelacje terenu, korytowanie i więcej.',
  },
  {
    icon: Truck,
    title: 'Transport',
    description: 'Transport materiałów sypkich, kruszyw i maszyn.',
  },
  {
    icon: Workflow,
    title: 'Utwardzanie terenu',
    description: 'Podbudowy, tłuczeń, drogi tymczasowe.',
  },
  {
    icon: BadgeHelp,
    title: 'Rozbiórki',
    description: 'Rozbiórki budynków, wyburzenia kontrolowane.',
  },
  {
    icon: Axe,
    title: 'Porządkowanie i wycinka',
    description: 'Prace leśne, karczowanie, oczyszczanie działek.',
  },
];

const AboutServicesOverview = ({ image = null }) => {
  return (
    <section className="mb-32 bg-[var(--color-white)]">
      <div className="grid overflow-hidden xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.78fr)]">
        <div className="px-4 py-12 md:p-[var(--space-6)]">
          <div className="mb-10 grid gap-6 border-b border-[var(--color-lines)] pb-10 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-12">
            <div>
              <Typography
                variant="text"
                className="mb-4 text-[14px] font-extrabold uppercase leading-none text-[var(--color-primary)]"
              >
                Usługi
              </Typography>

              <Typography
                variant="h2"
                className="max-w-[480px] text-[var(--color-primary-text)]"
              >
                Co możemy dla Ciebie zrobić?
              </Typography>
              <Typography
                  variant="text"
                  className="max-w-[620px] self-start pt-1 text-[var(--color-secondary-text)]"
              >
                Świadczymy szeroki zakres usług ziemnych i transportowych,
                dostosowanych do potrzeb każdej inwestycji.
              </Typography>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-0">
            {items.map(({ icon: Icon, title, description }, index) => (
              <div
                key={title}
                className={`flex min-h-[220px] flex-col py-2 xl:px-6 ${
                  index !== items.length - 1
                    ? 'border-b border-[var(--color-lines)] sm:border-b-0 xl:border-r'
                    : ''
                } border-[var(--color-lines)]`}
              >
                <div className="mb-8 flex h-12 items-center text-[var(--color-primary-text)]">
                  <Icon size={38} strokeWidth={1.7} />
                </div>

                <Typography
                  variant="text"
                  className="mb-5 max-w-[160px] text-[14px] font-extrabold uppercase leading-[1.35] text-[var(--color-primary-text)]"
                >
                  {title}
                </Typography>

                <Typography
                  variant="text"
                  className="max-w-[170px] text-[var(--color-secondary-text)]"
                >
                  {description}
                </Typography>

                <span className="mt-auto pt-8 text-[var(--color-primary)]">
                  <ArrowRight size={22} strokeWidth={1.9} />
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="relative min-h-[340px] bg-[var(--color-lines)] xl:min-h-full"
          style={{ clipPath: 'polygon(24% 0, 100% 0, 100% 100%, 0 100%, 0 33%)' }}
        >
          {image ? (
            <div className="h-full w-full">{image}</div>
          ) : (
            <div className="h-full w-full bg-[var(--color-lines)]" />
          )}

          <div className="absolute bottom-8 left-0 bg-[var(--color-primary)] px-8 py-7">
            <Link
              to="/oferta"
              className="inline-flex items-center gap-4 text-[14px] font-extrabold uppercase leading-[1.2] text-[var(--color-primary-text)]"
            >
              <span className="max-w-[130px]">Zobacz wszystkie usługi</span>
              <ArrowRight size={22} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutServicesOverview;
