'use client';

import TopBar from '@/components/TopBar';
import NavBar from '@/components/NavBar';
import PageHeader from '@/components/home/PageHeader';
import Portfolio from '@/components/Projects';
import { Footer } from '@/components/Footer';
import { BackToTop } from '@/components/BackToTop';

export default function PortfolioPage() {
  return (
    <>
      <TopBar />
      <NavBar />
      <PageHeader 
        title="Our Projects" 
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Our Projects', href: '/projects' }
        ]} 
      />
      <Portfolio />
      <Footer />
      <BackToTop />
    </>
  );
}