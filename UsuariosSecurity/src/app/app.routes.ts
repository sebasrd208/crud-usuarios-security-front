import { Routes } from '@angular/router';
import { Login } from './Componentes/login/login';
import { GuardarUsuarios } from './Componentes/Usuarios/guardar-usuarios/guardar-usuarios';
import { ListarTelefonos } from './Componentes/Telefonos/listar-telefonos/listar-telefonos';
import { guardGuard } from './Guards/guard-guard';
import { GuardarTelefonos } from './Componentes/Telefonos/guardar-telefonos/guardar-telefonos';
import { EditarTelefonos } from './Componentes/Telefonos/editar-telefonos/editar-telefonos';
import { EditarUsuarios } from './Componentes/Usuarios/editar-usuarios/editar-usuarios';
import { ListarUsuarios } from './Componentes/Usuarios/listar-usuarios/listar-usuarios';

export const routes: Routes = [
    {
        path: 'login',
        component: Login,
    },
    {
        path: 'registro',
        component: GuardarUsuarios,
    },
    {
        path: 'listar',
        component: ListarUsuarios,
        canActivate: [guardGuard],
    },
    {
        path: 'listar-telefonos',
        component: ListarTelefonos,
        canActivate: [guardGuard],
    },
    {
        path: 'guardar-telefonos',
        component: GuardarTelefonos,
        canActivate: [guardGuard],
    },
    {
        path: 'editar-telefonos',
        component: EditarTelefonos,
        canActivate: [guardGuard],
    },
    {
        path: 'editar-usuarios',
        component: EditarUsuarios,
        canActivate: [guardGuard],
    },
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {        
        path: '**',
        redirectTo: 'login',
    }
];
