import type { ElementType } from 'react';

export type Theme = 'light' | 'dark';

export interface ThemeProviderProps {
    theme: Theme;
    toggleTheme: () => void;
}

export interface AppInfo {
    id: number;
    title: string;
    category: 'Produtividade' | 'Redes Sociais' | 'Edição de Vídeo';
    description: string;
    longDescription: string;
    imageUrl: string;
    technologies: string[];
    webUrl?: string;
    stats: {
        version: string;
        rating: number;
        downloads: string;
    };
    screenshots: string[];
    status: 'Lançado' | 'Em Breve';
}

export interface TeamMember {
    name: string;
    role: string;
    imageUrl: string;
}

export interface Testimonial {
    quote: string;
    author: string;
    company: string;
    imageUrl: string;
}

export interface Service {
    icon: ElementType;
    title: string;
    description: string;
}

export interface ChatMessage {
    id: number;
    text: string;
    author: string;
    type: 'user' | 'bot';
}