import { TrabajadorDTO } from "../dto/TrabajadorDTO";
import { CreateTrabajadorRequest } from "../dto/CreateTrabajadorRequest";
import { ActualizarTrabajadorRequest } from "../dto/ActualizarTrabajadorRequest";
import type { ICrearTrabajadorUseCase } from "../ports/input/trabajador/ICrearTrabajadorUseCase";
import type { IObtenerTrabajadorUseCase } from "../ports/input/trabajador/IObtenerTrabajadorUseCase";
import type { IListarTrabajadoresUseCase } from "../ports/input/trabajador/IListarTrabajadoresUseCase";
import type { IActualizarTrabajadorUseCase } from "../ports/input/trabajador/IActualizarTrabajadorUseCase";
import type { IEliminarTrabajadorUseCase } from "../ports/input/trabajador/IEliminarTrabajadorUseCase";

export class TrabajadorService {
  constructor(
    private crearTrabajadorUseCase: ICrearTrabajadorUseCase,
    private obtenerTrabajadorUseCase: IObtenerTrabajadorUseCase,
    private listarTrabajadoresUseCase: IListarTrabajadoresUseCase,
    private actualizarTrabajadorUseCase: IActualizarTrabajadorUseCase,
    private eliminarTrabajadorUseCase: IEliminarTrabajadorUseCase
  ) {}

  async listarTrabajadores(): Promise<TrabajadorDTO[]> {
    return await this.listarTrabajadoresUseCase.execute();
  }

  async obtenerTrabajador(id_trabajador: number): Promise<TrabajadorDTO | null> {
    return await this.obtenerTrabajadorUseCase.execute(id_trabajador);
  }

  async crearTrabajador(request: CreateTrabajadorRequest): Promise<TrabajadorDTO> {
    return await this.crearTrabajadorUseCase.execute(request);
  }

  async actualizarTrabajador(
    id_trabajador: number,
    request: ActualizarTrabajadorRequest
  ): Promise<TrabajadorDTO> {
    return await this.actualizarTrabajadorUseCase.execute(id_trabajador, request);
  }

  async eliminarTrabajador(id_trabajador: number): Promise<void> {
    await this.eliminarTrabajadorUseCase.execute(id_trabajador);
  }
}
