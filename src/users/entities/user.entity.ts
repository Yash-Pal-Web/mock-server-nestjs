/* import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  password: string;

  // 🌟 dynamic unlimited fields storage
  @Column({ type: 'jsonb', nullable: true })
  extra: Record<string, any>;
}
 */