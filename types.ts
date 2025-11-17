export interface PortfolioItem {
  id: number;
  src: string;
  alt: string;
  title: string;
  description: string;
}

export type InvitationCategory = 'bodas' | '15-anos' | 'eventos';

export interface InvitationData {
  title: string;
  date: string;
  place: string;
  image: string;
}

// 👇 Agregá esto
declare module '*.png' {
  const src: string;
  export default src;
}
