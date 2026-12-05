import React from 'react';
import {
  Share2,
  Search,
  LayoutTemplate,
  PenTool,
  Film,
  Compass,
} from 'lucide-react';
import type { ServiceItem } from '../data/servicesData';

interface ServiceIconProps {
  iconKey: ServiceItem['iconKey'];
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({
  iconKey,
  className = 'h-6 w-6',
}) => {
  switch (iconKey) {
    case 'share':
      return <Share2 className={className} aria-hidden="true" />;
    case 'search':
      return <Search className={className} aria-hidden="true" />;
    case 'layout':
      return <LayoutTemplate className={className} aria-hidden="true" />;
    case 'pen':
      return <PenTool className={className} aria-hidden="true" />;
    case 'film':
      return <Film className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
  }
};
