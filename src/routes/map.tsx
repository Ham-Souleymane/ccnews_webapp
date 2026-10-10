import { createFileRoute } from '@tanstack/react-router';
import { EventMap } from '@/components/news/EventMap';
import { newsHead } from '@/lib/news/store';
export const Route = createFileRoute('/map')({ head:()=>newsHead('Événements autour de moi','Découvrez les rencontres et événements de votre ville.'), component:EventMap });
