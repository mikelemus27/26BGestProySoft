import type { ITrabajadorRepositoryPort } from "../../../ports/output/ITrabajadorRepositoryPort";
import type { IEliminarTrabajadorUseCase } from "../../../ports/input/trabajador/IEliminarTrabajadorUseCase";

export class EliminarTrabajadorUseCase implements IEliminarTrabajadorUseCase {
  constructor(private trabajadorRepository: ITrabajadorRepositoryPort) {}

  async execute(id_trabajador: number): Promise<void> {
    await this.trabajadorRepository.deleteById(id_trabajador);
  }
}
