import { Trabajador } from "../../../dominio/entities/Trabajador";

export interface ITrabajadorRepositoryPort {
  save(trabajador: Trabajador): Promise<Trabajador>;
  findById(id_trabajador: number): Promise<Trabajador | null>;
  findAll(): Promise<Trabajador[]>;
  deleteById(id_trabajador: number): Promise<void>;
}
