// src/types/index.ts

export enum UserProfile {
  ADMIN = 'Administrador',
  PROFESSIONAL = 'Profissional',
  PATIENT = 'Paciente'
}

export enum PermissionLevel {
  FULL = 'Acesso Total',
  LIMITED = 'Acesso Limitado',
  READ_ONLY = 'Somente Leitura'
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  profile: UserProfile;
  permissionLevel: PermissionLevel;
}

