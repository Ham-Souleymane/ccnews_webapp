import { createFileRoute } from '@tanstack/react-router';
import { Videos } from '@/components/news/Videos';
import { newsHead } from '@/lib/news/store';
export const Route = createFileRoute('/videos')({ head:()=>newsHead('Vidéos','Les vidéos partagées par la communauté C.C.NEWS.'), component:Videos });
