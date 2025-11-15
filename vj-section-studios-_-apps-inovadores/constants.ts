import { AppInfo, TeamMember, Testimonial, Service } from './types';
import { Smartphone, Code, Palette, BarChart3, Cloud, LifeBuoy } from 'lucide-react';

export const APPS_DATA: AppInfo[] = [
    {
        id: 1,
        title: 'ViralMaker Pro',
        category: 'Edição de Vídeo',
        description: 'A ferramenta definitiva para criar vídeos virais com IA.',
        longDescription: 'Cansado de passar horas editando vídeos para ter poucas visualizações? O ViralMaker Pro é seu editor de vídeo pessoal com inteligência artificial. Ele identifica as trends do momento, cria roteiros magnéticos e gera legendas dinâmicas que prendem a atenção. Com cortes automáticos e trilhas sonoras virais, você produz conteúdo de alta qualidade em minutos, não horas. Deixe a IA trabalhar e foque no que importa: ver seu perfil decolar.',
        imageUrl: 'https://picsum.photos/seed/viralmaker/600/400',
        technologies: ['IA Generativa', 'React Native', 'FFMPEG', 'Node.js'],
        webUrl: '#',
        stats: { version: '1.0', rating: 0, downloads: '0' },
        screenshots: ['https://picsum.photos/seed/vm1/800/600', 'https://picsum.photos/seed/vm2/800/600', 'https://picsum.photos/seed/vm3/800/600'],
        status: 'Em Breve',
    },
];

export const TEAM_MEMBERS: TeamMember[] = [
    { 
        name: 'VJ SECTION STUDIO', 
        role: 'Especialistas em Inovação & Código', 
        imageUrl: 'https://picsum.photos/seed/studio/400/400' 
    },
];

export const TESTIMONIALS: Testimonial[] = [
    {
        quote: "A VJ SECTION entregou nosso aplicativo no prazo e com uma qualidade excepcional. O profissionalismo da equipe é notável. Recomendo fortemente!",
        author: 'Ana Clara',
        company: 'CEO da Startup InovaTech',
        imageUrl: 'https://picsum.photos/seed/samantha/100/100'
    },
];

export const SERVICES_DATA: Service[] = [
    {
        icon: Smartphone,
        title: 'Desenvolvimento de Apps (iOS/Android)',
        description: 'Criamos aplicativos nativos e multiplataforma de alta performance, desde a ideia até o lançamento nas lojas.'
    },
    {
        icon: Code,
        title: 'Desenvolvimento Web',
        description: 'Construímos sistemas web, painéis administrativos e landing pages otimizadas para conversão.'
    },
    {
        icon: Palette,
        title: 'UI/UX Design',
        description: 'Desenhamos interfaces intuitivas e experiências de usuário memoráveis que encantam e retêm seus clientes.'
    },
    {
        icon: BarChart3,
        title: 'Consultoria em Tecnologia',
        description: 'Ajudamos sua empresa a escolher as melhores tecnologias e a estruturar projetos de software de sucesso.'
    },
    {
        icon: Cloud,
        title: 'Infraestrutura em Nuvem',
        description: 'Configuramos e gerenciamos infraestruturas escaláveis e seguras na AWS, Google Cloud e Azure.'
    },
    {
        icon: LifeBuoy,
        title: 'Manutenção e Suporte',
        description: 'Oferecemos planos de manutenção para garantir que seus aplicativos estejam sempre atualizados e funcionando.'
    }
];
