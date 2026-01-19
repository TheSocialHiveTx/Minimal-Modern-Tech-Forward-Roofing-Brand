import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  // Fix: Added React import at the top to resolve the React namespace
  icon: React.ReactNode;
}

export interface Testimony {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface NavigationLink {
  label: string;
  href: string;
}