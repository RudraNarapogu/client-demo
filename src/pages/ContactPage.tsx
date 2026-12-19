import React from 'react';
import { ContactSection } from '../components/ContactSection';
import { FaqSection } from '../components/FaqSection';

interface PageProps { onOpenBooking: () => void; }

export const ContactPage: React.FC<PageProps> = () => {
  return (
    <div className="pt-20 bg-[#0c0d0e] text-[#e5e5e7]">
      <ContactSection />
      <FaqSection />
    </div>
  );
};
