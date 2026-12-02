import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('clientes')
export class Cliente {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nombre!: string;

  @Column()
  email!: string;

  @Column({ nullable: true })
  telefono?: string;

  @Column()
  empresa!: string;

  @Column({ default: 'nuevo' })
  etapa!: string;
}
