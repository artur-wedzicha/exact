/**
 * Layout component that queries for data
 * with Gatsby's useStaticQuery component
 *
 * See: https://www.gatsbyjs.com/docs/how-to/querying-data/use-static-query/
 */

import * as React from 'react';

import './layout.css';
import '../../styles/global-tailwind.css';
import MainHeader from '../main-header/main-header';
import MainFooter from '../main-footer/main-footer';
import { useLocation } from '@reach/router';
import bgImageBack from '../../images/bg_1.png';
import bgImageFront from '../../images/bg_2.png';
import bgImageMobile from '../../images/bg_mobile.png';
import bgImageMobileSmall from '../../images/bg_mobile_small.png';
import useHomepageIntro from '@/hooks/useHomepageIntro';
import useHomepageBackgroundParallax from '@/hooks/useHomepageBackgroundParallax';

const Layout = ({ children, mainStyle }) => {
  const location = useLocation();
  const pathPrefix = __PATH_PREFIX__ || '';
  const normalizedPathname = pathPrefix
    ? location.pathname.replace(pathPrefix, '') || '/'
    : location.pathname;
  const isHomePage = normalizedPathname === '/';
  const { isVisible: isHomepageIntroVisible, isContentReady } =
    useHomepageIntro(isHomePage);
  const homepageBackgroundParallax = useHomepageBackgroundParallax(isHomePage);
  const computedMainStyle = isHomePage ? mainStyle : mainStyle;
  const buildParallaxTransform = ({
    pointerMultiplierX,
    pointerMultiplierY,
    scrollMultiplierY,
    baseScale,
    scaleDrop,
  }) => {
    const translateX =
      homepageBackgroundParallax.pointerRatioX * pointerMultiplierX;
    const translateY =
      homepageBackgroundParallax.pointerRatioY * pointerMultiplierY +
      homepageBackgroundParallax.scrollProgress * scrollMultiplierY;
    const scale =
      baseScale - homepageBackgroundParallax.scrollProgress * scaleDrop;

    return `translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
  };

  return (
    <div className={`layout ${isHomePage ? 'layout--homepage' : ''}`}>
      {isHomePage && (
        <>
          <div
            className="layout__home-background layout__home-background--mobile-small"
            style={{
              backgroundImage: `url(${bgImageMobileSmall})`,
            }}
            aria-hidden="true"
          />
          <div
            className="layout__home-background layout__home-background--mobile"
            style={{
              backgroundImage: `url(${bgImageMobile})`,
            }}
            aria-hidden="true"
          />
          <div
            className="layout__home-background layout__home-background--back"
            style={{
              backgroundImage: `url(${bgImageBack})`,
              transform: buildParallaxTransform({
                pointerMultiplierX: 28,
                pointerMultiplierY: 16,
                scrollMultiplierY: -74,
                baseScale: 1.02,
                scaleDrop: 0.015,
              }),
            }}
            aria-hidden="true"
          />
          <div
            className="layout__home-background layout__home-background--front"
            style={{
              backgroundImage: `url(${bgImageFront})`,
              transform: buildParallaxTransform({
                pointerMultiplierX: 18,
                pointerMultiplierY: 10,
                scrollMultiplierY: -48,
                baseScale: 1.05,
                scaleDrop: 0.03,
              }),
            }}
            aria-hidden="true"
          />
        </>
      )}
      {isHomePage && isHomepageIntroVisible && (
        <div className="layout__homepage-intro" aria-hidden="true">
          <div className="layout__homepage-intro-loader">
            <div className="layout__homepage-intro-loader-line" />
            <span className="layout__homepage-intro-loader-brand">EXACT</span>
            <span className="layout__homepage-intro-loader-caption">
              Roboty ziemne i transport
            </span>
          </div>
        </div>
      )}
      <MainHeader isHomePage={isHomePage}/>
      <main
        className={`layout__main ${
          isHomePage ? 'layout__main--homepage' : ''
        } ${isContentReady ? 'layout__main--intro-ready' : ''} pb-0 ${
          !isHomePage ? 'pt-24' : ''
        }`}
        style={computedMainStyle}
      >
        {children}
      </main>
      <MainFooter/>
    </div>
  )
};

export default Layout;
