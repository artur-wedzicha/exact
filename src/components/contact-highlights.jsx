import * as React from 'react';
import { Clock3, Mail, MapPin, Phone } from 'lucide-react';
import Typography from './Typography/typography';
import Container from './container/container';

const items = [
  {
    icon: Phone,
    label: 'Telefon',
    value: '537 202 251',
    description: 'Pon. - Pt.: 7:00 - 17:00\nSob.: 7:00 - 13:00',
    href: 'tel:+48537202251',
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: 'kontakt@exact-wedzicha.pl',
    description: 'Odpowiadamy w ciągu\n24 godzin',
    href: 'mailto:kontakt@exact-wedzicha.pl',
  },
  {
    icon: MapPin,
    label: 'Lokalizacja',
    value: 'Małopolska',
    description: 'Działamy na terenie całego\nwojewództwa',
  },
  {
    icon: Clock3,
    label: 'Szybka wycena',
    value: 'Bezpłatnie',
    description: 'Przygotujemy ofertę dopasowaną\ndo Twoich potrzeb',
  },
];

const ContactHighlights = () => {
  return (
    <section className="border-y border-[var(--color-lines)] bg-[var(--color-white)]">
      <Container>
        <div className="grid gap-px bg-[var(--color-lines)] md:grid-cols-2 xl:grid-cols-4">
          {items.map(({ icon: Icon, label, value, description, href }) => (
            <div
              key={label}
              className="bg-[var(--color-white)] px-[var(--space-5)] py-[var(--space-5)]"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center bg-[var(--color-white)] [border:1px_solid_var(--color-primary)] text-[var(--color-primary)]">
                  <Icon size={18} strokeWidth={2} />
                </div>

                <Typography
                  variant="text"
                  className="text-[12px] font-extrabold uppercase leading-none text-[var(--color-primary-text)]"
                >
                  {label}
                </Typography>
              </div>

              {href ? (
                <a
                  href={href}
                  className="mb-4 block text-[34px] font-extrabold leading-none text-[var(--color-primary-text)]"
                >
                  {value}
                </a>
              ) : (
                <Typography
                  variant="h4"
                  className="mb-4 text-[34px] font-extrabold leading-none text-[var(--color-primary-text)]"
                >
                  {value}
                </Typography>
              )}

              <Typography
                variant="text"
                className="whitespace-pre-line text-[16px] leading-[1.7] text-[var(--color-muted-text)]"
              >
                {description}
              </Typography>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ContactHighlights;
