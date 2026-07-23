import * as React from 'react';
import ContactForm from './form/form';

const RealizationsContact = ({ formVariant = 'realizations' }) => {
  const isContactVariant = formVariant === 'contact';
  const wrapperClassName = isContactVariant
    ? 'w-full lg:max-w-[65%]'
    : 'grid lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]';
  const contentClassName = isContactVariant ? 'w-full' : 'order-2 lg:order-1';

  return (
    <section className="mb-32 mt-24 overflow-hidden">
      <div className={wrapperClassName}>
        <div className={contentClassName}>
          <ContactForm variant={formVariant} />
        </div>
      </div>
    </section>
  );
};

export default RealizationsContact;
