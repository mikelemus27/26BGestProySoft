import { TrabajadorService } from "../../../../aplicacion/services/TrabajadorService";
import { TrabajadorDTO } from "../../../../aplicacion/dto/TrabajadorDTO";
import { CreateTrabajadorRequest } from "../../../../aplicacion/dto/CreateTrabajadorRequest";
import type { ActualizarTrabajadorRequest } from "../../../../aplicacion/dto/ActualizarTrabajadorRequest";

export class TrabajadorController {
  constructor(private trabajadorService: TrabajadorService) {}

  crearTrabajador = async (dtoTrabajador: CreateTrabajadorRequest): Promise<TrabajadorDTO> => {
    return await this.trabajadorService.crearTrabajador(dtoTrabajador);
  };

  obtenerTrabajador = async (id_trabajador: number): Promise<TrabajadorDTO | null> => {
    return await this.trabajadorService.obtenerTrabajador(id_trabajador);
  };

  listarTrabajadores = async (): Promise<TrabajadorDTO[]> => {
    return await this.trabajadorService.listarTrabajadores();
  };

  actualizarTrabajador = async (
    dtoActualizarTrabajador: ActualizarTrabajadorRequest
  ): Promise<TrabajadorDTO> => {
    return await this.trabajadorService.actualizarTrabajador(
      dtoActualizarTrabajador.id_trabajador,
      dtoActualizarTrabajador
    );
  };

  eliminarTrabajador = async (id_trabajador: number): Promise<void> => {
    await this.trabajadorService.eliminarTrabajador(id_trabajador);
  };
}
