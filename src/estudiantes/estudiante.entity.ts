import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('estudiantes')
export class Estudiante {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  documento!: string;

  @Column()
  nombreCompleto!: string;

  @Column()
  grado!: string;

  @Column({ default: '' })
  observaciones!: string;
}
