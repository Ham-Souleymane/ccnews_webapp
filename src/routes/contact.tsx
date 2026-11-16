import { createFileRoute } from '@tanstack/react-router';
import { ContactPage } from '@/components/news/ContactPage';
import { newsHead } from '@/lib/news/store';
export const Route = createFileRoute('/contact')({ head: () => newsHead('Nous contacter', 'Envoyez-nous un message, appelez-nous ou visitez notre site.'), component: ContactPage });
