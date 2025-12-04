import React from 'react';

export type Sender = 'user' | 'ai';

export interface Message {
  id: string;
  sender: Sender;
  content: string;
  type: 'text' | 'tool-usage' | 'image-result';
  toolName?: string;
  timestamp: number;
  images?: string[]; // Array of image URLs for result
}

export interface SidebarItem {
  id: string;
  icon: React.ElementType;
  label?: string;
  isActive?: boolean;
}