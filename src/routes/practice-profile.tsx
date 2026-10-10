import { createFileRoute,redirect } from '@tanstack/react-router';
import {newsHead} from '@/lib/news/store';
export const Route=createFileRoute('/practice-profile')({head:()=>newsHead('Nawa','Les voix citoyennes et les histoires de votre ville.'),beforeLoad:()=>{throw redirect({to:'/'})}});
