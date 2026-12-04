import type { ITrabajadorRepositoryPort } from "../../../ports/output/ITrabajadorRepositoryPort";
import type { IActualizarTrabajadorUseCase } from "../../../ports/input/trabajador/IActualizarTrabajadorUseCase";
import { TrabajadorDTO } from "../../../dto/TrabajadorDTO";
import { ActualizarTrabajadorRequest } from "../../../dto/ActualizarTrabajadorRequest";

export class ActualizarTrabajadorUseCase implements IActualizarTrabajadorUseCase {
  constructor(private trabajadorRepository: ITrabajadorRepositoryPort) {}

  async execute(
    id_trabajador: number,
    request: ActualizarTrabajadorRequest
  ): Promise<TrabajadorDTO> {
    const trabajador = await this.trabajadorRepository.findById(id_trabajador);
    if (!trabajador) {
      throw new Error("Trabajador no encontrado");
    }
    trabajador.actualizar(request.nombre, request.contrasena);
    const updated = await this.trabajadorRepository.save(trabajador);
    return new TrabajadorDTO(updated.id_trabajador!, updated.nombre);
  }
}
