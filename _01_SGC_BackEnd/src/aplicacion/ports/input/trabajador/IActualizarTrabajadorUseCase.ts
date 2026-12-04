import { TrabajadorDTO } from "../../../dto/TrabajadorDTO";
import { ActualizarTrabajadorRequest } from "../../../dto/ActualizarTrabajadorRequest";

export interface IActualizarTrabajadorUseCase {
  execute(id_trabajador: number, request: ActualizarTrabajadorRequest): Promise<TrabajadorDTO>;
}
