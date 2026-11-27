import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Prestamo } from '../prestamos/prestamo.entity';

@Entity('libros')
export class Libro {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  isbn!: string;

  @Column()
  titulo!: string;

  @Column()
  autor!: string;

  @Column()
  cantidadTotal!: number;

  @OneToMany(() => Prestamo, (prestamo) => prestamo.libro)
  prestamos!: Prestamo[];
}
