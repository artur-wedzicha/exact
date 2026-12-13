import * as React from 'react';
import ContactForm from './form/form';
import Typography from './Typography/typography';

const ContactSection = ({ image = null }) => {
  return (
    <section className="mb-32 mt-24 overflow-hidden bg-[var(--color-white)]">
      <div className="grid xl:grid-cols-[minmax(0,1.9fr)_minmax(320px,1fr)]">
        <div className="px-4 py-12 md:p-[var(--space-6)]">
          <Typography
            variant="h3"
            className="mb-6 text-[var(--color-primary-text)]"
          >
            Wyślij wiadomość
          </Typography>

          <span className="mb-10 block h-[4px] w-12 bg-[var(--color-primary)]" />

          <ContactForm variant="contact" showResponseInfo={false} />
        </div>

        <div className="relative min-h-[340px] bg-[var(--color-primary-text)] xl:min-h-full">
          {image ? (
            <div className="h-full w-full">{image}</div>
          ) : (
            <div className="h-full w-full bg-[linear-gradient(180deg,rgba(251,193,21,0.12)_0%,rgba(25,25,26,0.95)_100%)]" />
          )}

          <div className="pointer-events-none absolute inset-0 bg-[var(--color-image-overlay-soft)]" />

          <div className="pointer-events-none absolute inset-0 flex items-end justify-center pb-12 xl:items-center xl:justify-center xl:pb-0">
            <span className="text-[180px] font-extrabold leading-none text-transparent [-webkit-text-stroke:4px_var(--color-primary)] sm:text-[220px] xl:text-[240px]">
              X
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
