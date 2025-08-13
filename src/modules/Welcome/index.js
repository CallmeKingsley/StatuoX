import React, { useState, useEffect } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import AppTheme from '../../Common/Theme/AppTheme';
import AppAppBar from '../../Common/Components/AppAppBar';
import Hero from '../../Common/Components/Hero';
import LogoCollection from '../../Common/Components/LogoCollection';
import Highlights from '../../Common/Components/Highlights';
import Pricing from '../../Common/Components/Pricing';
import Features from '../../Common/Components/Features';
import Testimonials from '../../Common/Components/Testimonials';
import FAQ from '../../Common/Components/FAQ';
import Footer from '../../Common/Components/Footer';
import Card from '../Card'
export default function WelcomePage(props) {

  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('');

  const handleScroll = () => {
    setScrollY(window.scrollY);
  };

  const scrollToSection = (id) => {
    console.log('i was clicked', id)
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

   // Function to update active section based on scroll position
  const updateActiveSection = () => {
    const sections = ['hero', 'features', 'testimonials', 'highlights', 'faq'];
    const windowHeight = window.innerHeight;

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) {
        const offsetTop = element.offsetTop;
        const offsetBottom = offsetTop + element.clientHeight;

        if (scrollY >= offsetTop - windowHeight / 3 && scrollY <= offsetBottom - windowHeight / 3) {
          setActiveSection(section);
        }
      }
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('scroll', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', updateActiveSection);
    };
  }, [scrollY]);

  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />
      <AppAppBar 
      navLocation = {'welcome'}
      scrollY={scrollY}
      activeSection={activeSection}
      scrollToSection ={(id) => scrollToSection(id)} />
      <Hero id="hero" />
      <div> 
        <Highlights id="highlights" />
        <Divider />
        <Testimonials  id="testimonials"/>
        <Divider />
        <Pricing id="price" navLocation ={'WelcomeScreen'} />
        <Divider />
        <FAQ id="faq" />
        <Divider />
        <Footer showSubscription ={false} />
      </div>
    </AppTheme>
  );
}
