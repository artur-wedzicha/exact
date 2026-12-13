import * as React from 'react';
import { Link } from 'gatsby';
import { Clock3, Mail, MapPin, ArrowRight, Phone } from 'lucide-react';
import Typography from './Typography/typography';
import Container from './container/container';
import { routes } from '@/router/router';
import './button/button.css';

const contactDetails = [
  {
    icon: Phone,
    value: '48 537 202 251',
    href: 'tel:+48537202251',
  },
  {
    icon: Mail,
    value: 'biuro@exact-transport.pl',
  },
  {
    icon: MapPin,
    value: 'Zagacie, ul. Lawendowa 9',
  },
  {
    icon: Clock3,
    value: 'Pon - Pt: 7:00 - 17:00\nSob: 8:00 - 13:00',
  },
];

const markerLat = 50.0015796;
const markerLng = 19.7003077;
const centerLat = markerLat;
const centerLng = 19.55380661;
const markerQuery = encodeURIComponent(`${markerLat},${markerLng}`);
const centerQuery = encodeURIComponent(`${centerLat},${centerLng}`);
const googleEmbedSrc = `https://www.google.com/maps?q=${markerQuery}&ll=${centerQuery}&z=10&output=embed`;

const MapFrame = ({ className = 'h-full min-h-[420px] w-full border-0' }) => (
  <iframe
    title="Mapa Google - Exact Transport"
    src={googleEmbedSrc}
    className={className}
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  />
);

const MapInfoOverlay = () => (
  <div className="order-0 max-w-[320px] bg-[var(--color-white)] p-[var(--space-5)] shadow-[0_20px_60px_var(--color-shadow)] xl:absolute xl:bottom-[var(--space-6)] xl:left-[var(--space-6)]">
    <div className="mb-6 flex size-12 items-center justify-center bg-[var(--color-primary)] text-[var(--color-white)]">
      <MapPin size={24} strokeWidth={2} />
    </div>

    <Typography
      variant="h6"
      className="mb-4 text-[26px] font-extrabold leading-[1.2] text-[var(--color-primary-text)]"
    >
      Działamy na terenie całej Małopolski
    </Typography>

    <Typography
      variant="text"
      className="text-[18px] leading-[1.65] text-[var(--color-primary-text)]"
    >
      Obsługujemy klientów indywidualnych oraz firmy na terenie Krakowa i okolic
      do 100 km.
    </Typography>
  </div>
);

const ContactMapPanel = () => (
  <div>
    <Typography
      variant="text"
      className="mb-4 text-[14px] font-extrabold uppercase leading-none text-[var(--color-primary)]"
    >
      Gdzie nas znajdziesz?
    </Typography>

    <Typography
      variant="h3"
      className="mb-8 text-[var(--color-primary-text)]"
    >
      Siedziba firmy
    </Typography>

    <div className="mb-8 overflow-hidden border border-[var(--color-lines)]">
      <MapFrame className="h-[320px] w-full border-0" />
    </div>

    <div className="mb-8 border-l-[3px] border-[var(--color-primary)] pl-5">
      <Typography
        variant="h6"
        className="mb-2 text-[24px] font-extrabold leading-[1.2] text-[var(--color-primary-text)]"
      >
        Exact
      </Typography>

      <Typography
        variant="text"
        className="whitespace-pre-line text-[16px] leading-[1.7] text-[var(--color-muted-text)]"
      >
        ul. Spacerowa 15, 32-400 Myślenice{'\n'}woj. małopolskie
      </Typography>
    </div>

    <a
      href="https://www.google.com/maps/dir/?api=1&destination=50.0015796,19.7003077"
      target="_blank"
      rel="noreferrer"
      className="button button--outlined-dark min-h-[60px] min-w-0 gap-6 px-8 text-[15px]"
    >
      <span>Zobacz trasę</span>
      <ArrowRight size={20} strokeWidth={2.25} className="shrink-0" />
    </a>
  </div>
);

const Map = ({ variant = 'default' }) => {
  if (variant === 'contact-page') {
    return <ContactMapPanel />;
  }

  return (
    <Container>
      <section className="my-0 overflow-hidden rounded-[var(--border-radius)] border border-[var(--color-lines)] bg-[var(--color-white)] pb-16 md:my-32 md:pb-0">
        <div className="grid xl:grid-cols-[50%_50%]">
          <div className="relative flex min-h-[420px] flex-col xl:block">
            <MapInfoOverlay />
            <MapFrame className="order-1 h-full min-h-[420px] w-full border-0" />
          </div>

          <div className="border-t border-[var(--color-lines)] px-4 py-12 md:p-[var(--space-6)] xl:border-l xl:border-t-0">
            <Typography
              variant="text"
              className="mb-4 text-[14px] font-extrabold uppercase leading-none text-[var(--color-primary)]"
            >
              Kontakt
            </Typography>

            <div className="max-w-[480px]">
              <Typography
                variant="h2"
                className="mb-6 text-[42px] font-extrabold leading-[1.08] text-[var(--color-primary-text)]"
              >
                Porozmawiajmy o Twojej inwestycji.
              </Typography>
            </div>

            <span className="mb-8 block h-[4px] w-10 bg-[var(--color-primary)]" />

            <div className="mb-10 max-w-[480px]">
              <Typography
                variant="text"
                className="text-[18px] leading-[1.7] text-[var(--color-primary-text)]"
              >
                Masz pytania lub potrzebujesz wyceny? Skontaktuj się z nami -
                odpowiemy najszybciej jak to możliwe.
              </Typography>
            </div>

            <div className="mb-10 space-y-7">
              {contactDetails.map(({ icon: Icon, value, href }) => (
                <div key={value} className="grid grid-cols-[28px_minmax(0,1fr)] gap-5">
                  <div className="pt-1 text-[var(--color-primary)]">
                    <Icon size={22} strokeWidth={2} />
                  </div>

                  {href ? (
                    <a
                      href={href}
                      className="whitespace-pre-line text-[18px] leading-[1.6] text-[var(--color-primary-text)]"
                    >
                      {value}
                    </a>
                  ) : (
                    <Typography
                      variant="text"
                      className="whitespace-pre-line text-[18px] leading-[1.6] text-[var(--color-primary-text)]"
                    >
                      {value}
                    </Typography>
                  )}
                </div>
              ))}
            </div>

            <Link
              to={routes.contact.path}
              className="button button--secondary min-h-[64px] gap-6 px-8 text-[15px]"
            >
              <span>Napisz do nas</span>
              <ArrowRight size={22} strokeWidth={2.25} className="shrink-0" />
            </Link>
          </div>
        </div>
      </section>
    </Container>
  );
};

export default Map;
