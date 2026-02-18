import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { AuthGuard } from './core/guards/auth.guard';
import { INTERNAL_PATHS } from './core/constants/internal.routes';
import { AdminGuard } from './core/guards/admin.guard';
import { TokenResolver } from '@core/guards/token.resolver';

export const routes: Routes = [
    //{ path: '', redirectTo: '', pathMatch: 'full' },
    {
        path: '',
        resolve: { token: TokenResolver },
        children: [
            {
                path: '',
                loadComponent: () =>
                    import('./modules/auth/login/login.component').then((m) => m.LoginComponent),
            },
        ],
    },
    {
        path: INTERNAL_PATHS.AUTH_DEFAULT,
        canActivate: [AuthGuard],
        loadChildren: () => import('./modules/auth/auth.routes').then(m => m.AUT_ROUTES)
    },
    {
        path: INTERNAL_PATHS.APP_LOGOUT,
        canActivate: [AuthGuard],
        loadComponent: () =>
            import('./shared/layout/logout/logout.component').then((m) => m.LogoutComponent),
    },
    {
        path: INTERNAL_PATHS.APP_SYSTEM_HOME,
        canActivate: [AdminGuard],
        loadComponent: () =>
            import('./shared/layout/skeleton/skeleton.component').then((m) => m.SkeletonComponent),
        loadChildren: () => import('./modules/home/home.routes').then(m => m.HOME_ROUTES)
    },
    {
        path: 'gestion-efas',
        canActivate: [AdminGuard],
        loadComponent: () =>
            import('./shared/layout/skeleton/skeleton.component').then((m) => m.SkeletonComponent),
        loadChildren: () =>
            loadRemoteModule({
                remoteName: 'gestion-efas',
                exposedModule: './routes'
            }).then((m) => m.routes),
    },
    {
        path: 'problemas-ambientales',
        canActivate: [AdminGuard],
        loadComponent: () =>
            import('./shared/layout/skeleton/skeleton.component').then((m) => m.SkeletonComponent),
        loadChildren: () =>
            loadRemoteModule({
                remoteName: 'problemas-ambientales',
                exposedModule: './routes'
            }).then((m) => m.routes),
    },
    {
        path: 'administrados-uf',
        canActivate: [AdminGuard],
        loadComponent: () =>
            import('./shared/layout/skeleton/skeleton.component').then((m) => m.SkeletonComponent),
        loadChildren: () =>
            loadRemoteModule({
                remoteName: 'administrados-uf',
                exposedModule: './routes'
            }).then((m) => m.routes),
    },
    {
        path: 'mantenimiento',
        canActivate: [AdminGuard],
        loadComponent: () =>
            import('./shared/layout/skeleton/skeleton.component').then((m) => m.SkeletonComponent),
        loadChildren: () =>
            loadRemoteModule({
                remoteName: 'mantenimiento',
                exposedModule: './routes'
            }).then((m) => m.routes),
    },
    {
        path: 'explotacion-informacion',
        canActivate: [AdminGuard],
        loadComponent: () =>
            import('./shared/layout/skeleton/skeleton.component').then((m) => m.SkeletonComponent),
        loadChildren: () =>
            loadRemoteModule({
                remoteName: 'explotacion-informacion',
                exposedModule: './routes'
            }).then((m) => m.routes),
    },
    {
        path: 'administrados-uf-interno',
        canActivate: [AdminGuard],
        loadComponent: () =>
            import('./shared/layout/skeleton/skeleton.component').then((m) => m.SkeletonComponent),
        loadChildren: () =>
            loadRemoteModule({
                remoteName: 'administrados-uf-interno',
                exposedModule: './routes'
            }).then((m) => m.routes),
    }  ,
    {
        path: 'reportes',
        canActivate: [AdminGuard],
        loadComponent: () =>
            import('./shared/layout/skeleton/skeleton.component').then((m) => m.SkeletonComponent),
        loadChildren: () =>
            loadRemoteModule({
                remoteName: 'reportes',
                exposedModule: './routes'
            }).then((m) => m.routes),
    }
];


