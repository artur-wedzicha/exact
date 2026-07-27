import * as React from 'react';
import Typography from './Typography/typography';
import ContactForm from './form/form';
import Map from './map';

const ContactPageLayout = () => {
  return (
    <section className="mb-32 border-t border-[var(--color-lines)] bg-[var(--color-white)]">
      <div className="grid xl:grid-cols-[minmax(0,1.05fr)_minmax(380px,0.95fr)]">
        <div className="border-b border-[var(--color-lines)] py-[var(--space-6)] pr-[var(--space-6)] xl:border-b-0 xl:border-r">
          <Typography
            variant="text"
            className="mb-4 text-[14px] font-extrabold uppercase leading-none text-[var(--color-primary)]"
          >
            Napisz do nas
          </Typography>

          <Typography
            variant="h3"
            className="mb-10 text-[var(--color-primary-text)]"
          >
            Wyślij zapytanie
          </Typography>

          <ContactForm variant="contact-page" showResponseInfo={false} />
        </div>

        <div className="py-[var(--space-6)] xl:pl-[var(--space-6)]">
          <Map variant="contact-page" />
        </div>
      </div>
    </section>
  );
};

export default ContactPageLayout;
