
import React from 'react';

export interface MenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  path: string;
  children?: MenuItem[];
}

export interface MenuSection {
  title: string;
  items: MenuItem[];
}

export type ViewType = 'dashboard' | 'account' | 'games' | 'sdk' | 'config' | 'packing' | 'params' | 'assets';
