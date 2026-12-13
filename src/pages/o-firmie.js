import React from 'react';
import '../styles/global.css';
import './index.css';

import Layout from '../components/layout/layout';
import Seo from '../components/seo';
import EquipmentSection from '@/components/sections/equipment/section-equipment';
import AboutServicesOverview from '@/components/about-services-overview';
import Container from '@/components/container/container';
import PageHeader from '@/components/pageheader';
import aboutPageImage from '@/images/onas.jpg';
import ContactSection from '@/components/contact-section';
import StatsCards from '@/components/stats-cards';
import { ShieldCheck, Truck, Users, HardHat } from 'lucide-react';
import RevealSection from '@/components/reveal-section';
import { StaticImage } from 'gatsby-plugin-image';

const aboutStats = [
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

export default function AboutUsPage() {
  return (
    <Layout
      mainStyle={{
        backgroundImage: `url(${aboutPageImage})`,
        backgroundPosition: 'right top',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <Seo
        title="O firmie"
        description="Poznaj Exact, nasze doświadczenie, zaplecze sprzętowe i zakres usług ziemnych oraz transportowych."
      />

      <Container>
        <div className="mt-24 pb-10" />

        <RevealSection delay={80} threshold={0.05}>
          <PageHeader
            title="O firmie"
            description="Poznaj Exact, nasze doświadczenie, zaplecze sprzętowe i zakres usług ziemnych oraz transportowych."
            transparent
          />
        </RevealSection>

        <RevealSection delay={180}>
          <section className="mb-32 mt-12">
            <StatsCards
              items={aboutStats}
              cardBackgroundClassName="bg-[var(--color-white)]"
            />
          </section>
        </RevealSection>

        <RevealSection delay={240}>
          <AboutServicesOverview
            image={(
              <StaticImage
                src="../images/a.png"
                alt="Exact podczas realizacji prac ziemnych"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
                placeholder="none"
                loading="eager"
                formats={['auto', 'webp']}
              />
            )}
          />
        </RevealSection>

        <RevealSection delay={280}>
          <ContactSection />
        </RevealSection>

        <RevealSection delay={320}>
          <section className={'mb-32'}>
            <EquipmentSection />
          </section>
        </RevealSection>
      </Container>
    </Layout>
  );
}
