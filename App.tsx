import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { PromosFormules } from './components/PromosFormules';
import { CustomBuilder } from './components/CustomBuilder';
import { LocationHours } from './components/LocationHours';
import { ReviewsSection } from './components/ReviewsSection';
import { Footer } from './components/Footer';
import { ItemModal } from './components/ItemModal';
import { CartDrawer } from './components/CartDrawer';
import { CallModal } from './components/CallModal';
import { CartItem, MenuItem, SelectedItemOption } from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('menu');
  const [selectedMenuItem, setSelectedMenuItem] = useState<{ item: MenuItem; qty: number } | null>(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState<boolean>(false);
  const [callModalOpen, setCallModalOpen] = useState<boolean>(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  return <div>App</div>;
}
