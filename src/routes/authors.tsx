import { createFileRoute } from '@tanstack/react-router';
import { AuthorsPage } from '@/components/news/AuthorsPage';
import { newsHead } from '@/lib/news/store';
export const Route = createFileRoute('/authors')({ head: () => newsHead('Auteurs & Éditeurs', 'Découvrez les contributeurs et journalistes de C.C.NEWS.'), component: AuthorsPage });
