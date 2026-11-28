export interface Cliente {
  id: number;
  nombre: string;
  email: string;
  telefono?: string;
  empresa: string;
  etapa: 'nuevo' | 'contactado' | 'propuesta' | 'cerrado';
}
