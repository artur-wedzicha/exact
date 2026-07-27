import React from 'react';
import '../styles/global.css';
import './index.css';

import Layout from '../components/layout/layout';
import Seo from '../components/seo';
import Slider from '../components/slider/slider';
import AboutUs from '../components/aboutus';
import Container from '../components/container/container';
import Services from '@/components/services/services';
import Assortment from '@/components/assortment';
import Gallery from '@/components/gallery';
import ContactBanner from '@/components/contact-banner';
import Map from '@/components/map';
import { services } from '@/constants/services';
import RevealSection from '@/components/reveal-section';

export default function HomePage() {
    return (
        <Layout>
            <Seo
                title="Strona główna"
                description="Witaj na mojej super stronie Gatsby!"
            />
            <Container>
                <RevealSection delay={120} threshold={0.05} className="px-4 md:px-0">
                    <Slider/>
                </RevealSection>
                <RevealSection delay={320}>
                    <AboutUs/>
                </RevealSection>
            </Container>

            <RevealSection>
                <ContactBanner/>
            </RevealSection>
            <RevealSection delay={80}>
                <Services items={services} mobileScrollable />
            </RevealSection>

            <Container>
                <RevealSection>
                    <Assortment/>
                </RevealSection>
            </Container>
            <RevealSection>
                <Gallery/>
            </RevealSection>
            <RevealSection>
                <Map/>
            </RevealSection>
        </Layout>
    );
}
