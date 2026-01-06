import { Routes } from '@angular/router';
import { Card } from './card/card';
import { Contact } from './contact/contact';
import { Home } from './home/home';
import { SingleLsitView } from './single-lsit-view/single-lsit-view';

export const routes: Routes = [

    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'pro', component: Card },
    { path: 'contact', component: Contact },
    { path: 'single-lsit-view/:titleid', component: SingleLsitView }
];
