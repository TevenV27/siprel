import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Prestamo } from '../prestamos/prestamo.entity';

@Entity('devoluciones')
export class Devolucion {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  prestamoId!: number;

  @OneToOne(() => Prestamo, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'prestamoId' })
  prestamo!: Prestamo;

  @Column({ type: 'timestamptz' })
  fechaDevolucion!: Date;
}
