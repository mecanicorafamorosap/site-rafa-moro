import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EmergencySection } from './components/EmergencySection';
import { ServicesSection } from './components/ServicesSection';
import { ServicesCatalogPage } from './components/ServicesCatalogPage';
import { AppointmentSection } from './components/AppointmentSection';
import { AppointmentPage } from './components/AppointmentPage';
import { PartnersSection } from './components/PartnersSection';
import { CompletedJobsSection } from './components/CompletedJobsSection';
import { VideosSection } from './components/VideosSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingEmergencyButton } from './components/FloatingEmergencyButton';

function isServicesCatalogUrl(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '');
  const params = new URLSearchParams(window.location.search);
  return path === '/servicos' || params.get('pagina') === 'servicos';
}

function isAppointmentUrl(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '');
  const params = new URLSearchParams(window.location.search);
  return path === '/agendamento' || params.get('pagina') === 'agendamento';
}

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [showCatalogPage, setShowCatalogPage] = useState<boolean>(() =>
    isServicesCatalogUrl()
  );
  const [showAppointmentPage, setShowAppointmentPage] = useState<boolean>(() =>
    isAppointmentUrl()
  );

  useEffect(() => {
    const handlePopState = () => {
      setShowCatalogPage(isServicesCatalogUrl());
      setShowAppointmentPage(isAppointmentUrl());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleOpenFullCatalog = () => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/servicos');
    }
    setShowAppointmentPage(false);
    setShowCatalogPage(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackHome = () => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
    }
    setShowCatalogPage(false);
    setShowAppointmentPage(false);
    setActiveSection('inicio');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Scroll to section handler
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Listen to scroll to update active section in navbar
  useEffect(() => {
    if (showCatalogPage || showAppointmentPage) return;

    const sectionIds = ['inicio', 'servicos', 'agendamento', 'socorro', 'parceiros', 'trabalhos', 'videos', 'contato'];
    
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        if (id === 'inicio' && window.scrollY < 400) {
          setActiveSection('inicio');
          break;
        }
        const elem = document.getElementById(id);
        if (elem && elem.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showCatalogPage, showAppointmentPage]);

  if (showCatalogPage) {
    return <ServicesCatalogPage onBackHome={handleBackHome} />;
  }

  if (showAppointmentPage) {
    return <AppointmentPage onBackHome={handleBackHome} />;
  }

  return (
    <div className="min-h-screen bg-[#0a0b0e] text-gray-100 flex flex-col font-sans selection:bg-red-600 selection:text-white pb-14 lg:pb-0">
      {/* Navigation Header */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <div id="inicio">
          <Hero
            onOpenEmergency={() => handleNavigate('socorro')}
            onExploreServices={() => handleNavigate('servicos')}
          />
        </div>

        {/* 24-Hour Emergency System Section */}
        <EmergencySection />

        {/* Professional Auto Services Section */}
        <ServicesSection
          onOpenEmergency={() => handleNavigate('socorro')}
          onOpenFullCatalog={handleOpenFullCatalog}
        />

        {/* Workshop Appointment Booking Form Section */}
        <AppointmentSection />

        {/* Partner Network Section (Towing, Hotels, Inns, Car Wash, Tires) */}
        <PartnersSection />

        {/* Completed Daily Workshop Vehicles Showcase */}
        <CompletedJobsSection />

        {/* Educational Video Library & Safety Advice */}
        <VideosSection />

        {/* Location & Contact Section */}
        <ContactSection />
      </main>

      {/* Official Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenFullCatalog={handleOpenFullCatalog}
      />

      {/* Persistent Floating Emergency Button for Mobile & Desktop */}
      <FloatingEmergencyButton
        onOpenEmergency={() => handleNavigate('socorro')}
      />
    </div>
  );
}
