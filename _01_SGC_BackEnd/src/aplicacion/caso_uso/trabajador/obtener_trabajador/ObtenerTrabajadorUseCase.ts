import type { ITrabajadorRepositoryPort } from "../../../ports/output/ITrabajadorRepositoryPort";
import type { IObtenerTrabajadorUseCase } from "../../../ports/input/trabajador/IObtenerTrabajadorUseCase";
import { TrabajadorDTO } from "../../../dto/TrabajadorDTO";

export class ObtenerTrabajadorUseCase implements IObtenerTrabajadorUseCase {
  constructor(private trabajadorRepository: ITrabajadorRepositoryPort) {}

  async execute(id_trabajador: number): Promise<TrabajadorDTO | null> {
    const trabajador = await this.trabajadorRepository.findById(id_trabajador);
    if (!trabajador) return null;
    return new TrabajadorDTO(trabajador.id_trabajador!, trabajador.nombre);
  }
}
