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

export default function HomePage() {
    return (
        <Layout>
            <Seo
                title="Strona główna"
                description="Witaj na mojej super stronie Gatsby!"
            />
            <Container>
                <Slider/>
                <AboutUs/>
            </Container>

            <ContactBanner/>
            <Services items={services}/>

            <Container>
                <Assortment/>
            </Container>
            <Gallery/>
            <Map/>
        </Layout>
    );
}
