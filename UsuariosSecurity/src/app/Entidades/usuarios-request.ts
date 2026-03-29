export interface UsuarioRequest {    
    username: string;
    password: string;
    rol: 'ADMIN' | 'USER';
}