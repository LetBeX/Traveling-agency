
export interface NavItem {
  id: string;
  label: string;
  path: string;
}

export interface ContentCard {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface AIInsight {
  title: string;
  content: string;
  fact: string;
}
