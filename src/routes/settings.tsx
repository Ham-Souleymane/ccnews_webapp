import { createFileRoute } from '@tanstack/react-router';
import { SettingsPage } from '@/components/news/AccountPages';
import { newsHead } from '@/lib/news/store';
export const Route = createFileRoute('/settings')({head:()=>newsHead('Réglages','Langue, sons et préférences de votre expérience C.C.NEWS.'),component:SettingsPage});