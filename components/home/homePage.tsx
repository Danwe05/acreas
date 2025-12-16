'use client';

import TopBar from '@/components/TopBar';
import NavBar from '@/components/NavBar';
import Carousel from '@/components/Carousel';
import { Feature } from '../Feature';
import {About} from '@/components/About';
import {Facts} from '@/components/Facts';
import {Service} from '@/components/Service';
import VideoSection from '@/components/VideoSection';
import {Team} from '@/components/Team';
import {FAQs} from '@/components/FAQs';
import {Testimonial} from '@/components/Testimonial';
import {Blog} from '@/components/Blog';
import {Footer} from '@/components/Footer';
import {BackToTop} from '@/components/BackToTop';
import Portfolio from '../Projects';

export default function Home() {
  return (
    <>
      <TopBar />
      <NavBar />
      <Carousel />
      <Feature />
      <About />
      <Facts />
      <Service />
      <Portfolio />
      <VideoSection />
      <Team />
      <FAQs />
      <Testimonial />
      <Blog />
      <Footer />
      <BackToTop />
    </>
  );
}