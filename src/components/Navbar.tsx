import React from 'react';
import { Header } from './Header';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  return <Header onOpenBooking={onOpenBooking} />;
};
