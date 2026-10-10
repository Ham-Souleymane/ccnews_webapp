import { createFileRoute } from '@tanstack/react-router';
import { EditProfilePage } from '@/components/news/AccountPages';
import { newsHead } from '@/lib/news/store';
export const Route = createFileRoute('/profile/edit')({head:()=>newsHead('Modifier mon profil','Personnalisez votre photo, couverture et profil citoyen C.C.NEWS.'),component:EditProfilePage});