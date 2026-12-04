import type { ITrabajadorRepositoryPort } from "../../../ports/output/ITrabajadorRepositoryPort";
import type { ICrearTrabajadorUseCase } from "../../../ports/input/trabajador/ICrearTrabajadorUseCase";
import { Trabajador } from "../../../../dominio/entities/Trabajador";
import { TrabajadorDTO } from "../../../dto/TrabajadorDTO";
import { CreateTrabajadorRequest } from "../../../dto/CreateTrabajadorRequest";

export class CrearTrabajadorUseCase implements ICrearTrabajadorUseCase {
  constructor(private trabajadorRepository: ITrabajadorRepositoryPort) {}

  async execute(request: CreateTrabajadorRequest): Promise<TrabajadorDTO> {
    const trabajador = Trabajador.crear(request.nombre, request.contrasena);
    const saved = await this.trabajadorRepository.save(trabajador);
    return new TrabajadorDTO(saved.id_trabajador!, saved.nombre);
  }
}
