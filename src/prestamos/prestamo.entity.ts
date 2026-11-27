import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Libro } from '../libros/libro.entity';
import { Estudiante } from '../estudiantes/estudiante.entity';

@Entity('prestamos')
export class Prestamo {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  libroId!: number;

  @ManyToOne(() => Libro, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'libroId' })
  libro!: Libro;

  @Column()
  estudianteId!: number;

  @ManyToOne(() => Estudiante, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'estudianteId' })
  estudiante!: Estudiante;

  @Column()
  cantidad!: number;

  @Column({ type: 'timestamptz' })
  fechaPrestamo!: Date;

  @Column({ default: false })
  devuelto!: boolean;
}
