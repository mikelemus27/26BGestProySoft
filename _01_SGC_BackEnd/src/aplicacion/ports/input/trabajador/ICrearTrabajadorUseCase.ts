import { TrabajadorDTO } from "../../../dto/TrabajadorDTO";
import { CreateTrabajadorRequest } from "../../../dto/CreateTrabajadorRequest";

export interface ICrearTrabajadorUseCase {
  execute(request: CreateTrabajadorRequest): Promise<TrabajadorDTO>;
}
