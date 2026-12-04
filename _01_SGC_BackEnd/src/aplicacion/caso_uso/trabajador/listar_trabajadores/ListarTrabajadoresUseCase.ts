import type { ITrabajadorRepositoryPort } from "../../../ports/output/ITrabajadorRepositoryPort";
import type { IListarTrabajadoresUseCase } from "../../../ports/input/trabajador/IListarTrabajadoresUseCase";
import { TrabajadorDTO } from "../../../dto/TrabajadorDTO";

export class ListarTrabajadoresUseCase implements IListarTrabajadoresUseCase {
  constructor(private trabajadorRepository: ITrabajadorRepositoryPort) {}

  async execute(): Promise<TrabajadorDTO[]> {
    const trabajadores = await this.trabajadorRepository.findAll();
    return trabajadores.map((t) => new TrabajadorDTO(t.id_trabajador!, t.nombre));
  }
}
