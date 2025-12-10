import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
  color: 'blue' | 'red' | 'green';
}

export interface SocialLink {
  name: string;
  url: string;
  icon: LucideIcon;
}
