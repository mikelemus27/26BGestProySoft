export interface IEliminarTrabajadorUseCase {
  execute(id_trabajador: number): Promise<void>;
}
