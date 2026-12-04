export class ActualizarTrabajadorRequest {
  constructor(
    public id_trabajador: number,
    public nombre: string,
    public contrasena: string
  ) {}
}
