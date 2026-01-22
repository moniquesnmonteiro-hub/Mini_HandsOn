import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('users')
export default class User {

    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ nullable: false, type: "varchar" })
    nome!: string;

    @Column({ type: "varchar", nullable: false, unique: true })
    email!: string;

    @Column({ type: "varchar", nullable: false })
    genero!: string;

    @Column({ type: "varchar", nullable: false })
    password!: string;

    @Column({ type: "boolean", nullable: false, default: true })
    status!: boolean;
}