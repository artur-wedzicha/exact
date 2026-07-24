import * as React from 'react';
import Typography from './Typography/typography';
import useCountUp from '@/hooks/useCountUp';

const StatCard = ({
  icon: Icon,
  value,
  label,
  description,
  cardBackgroundClassName,
}) => {
  const { ref, displayValue } = useCountUp(value);

  return (
    <div
      className={`${cardBackgroundClassName} px-[var(--space-4)] py-[var(--space-5)]`.trim()}
    >
      <div className="mb-8 flex h-10 items-center text-[var(--color-primary)]">
        <Icon size={28} strokeWidth={1.75} />
      </div>

      <Typography
        variant="h4"
        className="mb-2 text-[34px] font-extrabold leading-none text-[var(--color-primary-text)]"
      >
        <span ref={ref}>{displayValue}</span>
      </Typography>

      <Typography
        variant="text"
        className="mb-4 text-[12px] font-extrabold uppercase leading-[1.3] text-[var(--color-primary-text)]"
      >
        {label}
      </Typography>

      <Typography
        variant="text"
        className="max-w-[210px] text-[14px] leading-[1.65] text-[var(--color-muted-text)]"
      >
        {description}
      </Typography>
    </div>
  );
};

const StatsCards = ({
  items = [],
  cardBackgroundClassName = 'bg-[var(--color-background)]',
}) => {
  if (!items.length) {
    return null;
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <StatCard
          key={item.label}
          cardBackgroundClassName={cardBackgroundClassName}
          {...item}
        />
      ))}
    </div>
  );
};

export default StatsCards;
