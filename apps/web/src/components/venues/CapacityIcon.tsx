import React from 'react';
import { Users, Users2 } from 'lucide-react';

export function CapacityIcon({ name }: { name: string }) {
  switch (name) {
    case 'person':
      return (
        <Users2 size={24} className="text-neutral-700 dark:text-neutral-300" />
      );
    case 'dining':
      return (
        <Users size={24} className="text-neutral-700 dark:text-neutral-300" />
      );
    default:
      return (
        <Users size={24} className="text-neutral-700 dark:text-neutral-300" />
      );
  }
}

export default CapacityIcon;
