import { TrabajadorDTO } from "../../../dto/TrabajadorDTO";

export interface IListarTrabajadoresUseCase {
  execute(): Promise<TrabajadorDTO[]>;
}
