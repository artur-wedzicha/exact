import React from 'react';
import '../styles/global.css';
import './index.css';

import Layout from '../components/layout/layout';
import Seo from '../components/seo';
import EquipmentSection from '@/components/sections/equipment/section-equipment';
import AboutServicesOverview from '@/components/about-services-overview';
import Container from '@/components/container/container';
import Breadcrumbs from '@/components/breadcrumbs';
import PageHeader from '@/components/pageheader';
import aboutPageImage from '@/images/onas.jpg';
import ContactSection from '@/components/contact-section';
import StatsCards from '@/components/stats-cards';
import { ShieldCheck, Truck, Users, HardHat } from 'lucide-react';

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
        <div className="mt-24 pb-10">
          <Breadcrumbs
            items={[
              { label: 'Strona główna', to: '/' },
              { label: 'O firmie' },
            ]}
          />
        </div>

        <PageHeader
          title="O firmie"
          description="Poznaj Exact, nasze doświadczenie, zaplecze sprzętowe i zakres usług ziemnych oraz transportowych."
          transparent
        />

        <section className="mb-32 mt-12">
          <StatsCards
            items={aboutStats}
            cardBackgroundClassName="bg-[var(--color-white)]"
          />
        </section>

        <AboutServicesOverview />

        <ContactSection />

        <section className={'mb-32'}>
          <EquipmentSection />
        </section>
      </Container>
    </Layout>
  );
}
