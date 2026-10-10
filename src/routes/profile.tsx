import { createFileRoute, Outlet, useRouterState } from '@tanstack/react-router';
import { Profile } from '@/components/news/Profile';
import { newsHead } from '@/lib/news/store';
export const Route = createFileRoute('/profile')({ head:()=>newsHead('Mon profil','Publications et abonnements de votre profil citoyen.'), component:ProfileRoute });
function ProfileRoute(){const editing=useRouterState({select:s=>s.location.pathname!=='/profile'});return editing?<Outlet/>:<><Profile/><Outlet/></>}
