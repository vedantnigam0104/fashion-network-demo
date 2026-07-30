import React from 'react';
import { Calendar, Globe, MapPin, Tag, Users, Users2 } from 'lucide-react';
import IconText from './IconText';

export type VenueQuickInfo = {
  address: string;
  priceRange: string;
  capacity: number;
  years: number;
  website: string;
  teamSize: number;
};

export function QuickInfo({ v }: { v: VenueQuickInfo }) {
  const items = [
    {
      icon: <MapPin size={16} className="text-neutral-400" />,
      content: v.address,
    },
    {
      icon: <Tag size={16} className="text-neutral-400" />,
      content: v.priceRange,
    },
    {
      icon: <Users size={16} className="text-neutral-400" />,
      content: `${v.capacity} guests`,
    },
    {
      icon: <Calendar size={16} className="text-neutral-400" />,
      content: `${v.years} years in business`,
    },
    {
      icon: <Globe size={16} className="text-neutral-400" />,
      content: (
        <a href={v.website} className="underline">
          Visit website
        </a>
      ),
    },
    {
      icon: <Users2 size={16} className="text-neutral-400" />,
      content: `${v.teamSize} team members`,
    },
  ];

  return (
    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {items.map((item, index) => (
        <IconText key={index} icon={item.icon}>
          {item.content}
        </IconText>
      ))}
    </div>
  );
}

export default QuickInfo;
