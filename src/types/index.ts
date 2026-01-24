// src/types/index.ts

export enum UserProfile {
  ADMIN = 'Administrador',
  PROFESSIONAL = 'Profissional', // Corrigi para Profissional (para diferenciar do Admin)
  PATIENT = 'Paciente'
}

export enum PermissionLevel {
  TOTAL = 'Acesso Total',
  LIMITED = 'Acesso Limitado',
  READ_ONLY = 'Somente Leitura'
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Opcional pois Paciente pode não ter senha inicialmente
  profile: UserProfile;
  permissionLevel?: PermissionLevel;
  
  // Novos Atributos Específicos
  crm?: string; // Apenas Profissional
  networkCredential?: string; // Apenas Profissional
  status?: 'Ativo' | 'Suspenso'; // Profissional e Paciente

  susId?: string;
  birthDate?: string; // Formato YYYY-MM-DD
  cpf?: string;      // Novo
  phone?: string;    // Novo
  gender?: 'M' | 'F'; // Novo (para decidir o avatar, opcional)
}