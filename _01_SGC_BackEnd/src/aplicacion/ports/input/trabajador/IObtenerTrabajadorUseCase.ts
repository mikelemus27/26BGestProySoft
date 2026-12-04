import { TrabajadorDTO } from "../../../dto/TrabajadorDTO";

export interface IObtenerTrabajadorUseCase {
  execute(id_trabajador: number): Promise<TrabajadorDTO | null>;
}
