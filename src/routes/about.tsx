import { createFileRoute } from '@tanstack/react-router';
import { AboutPage } from '@/components/news/AboutPage';
import { newsHead } from '@/lib/news/store';
export const Route = createFileRoute('/about')({ head: () => newsHead('À propos', 'Propriétaire, mission éditoriale et politique de corrections de C.C.NEWS.'), component: AboutPage });
