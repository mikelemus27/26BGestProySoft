

import { TrabajadorValidationError } from "../errors/TrabajadorValidationError";

export class Trabajador {
  private constructor(
    public readonly id_trabajador: number | null,
    private _nombre: string,
    private _contrasena: string
  ) {}

  get nombre(): string { return this._nombre; }
  get contrasena(): string { return this._contrasena; }

  static crear(nombre: string, contrasena: string): Trabajador {
    if (!nombre || nombre.trim().length < 2) {
      throw new TrabajadorValidationError("El nombre del trabajador debe tener al menos 2 caracteres");
    }
    if (!contrasena || contrasena.trim().length < 4) {
      throw new TrabajadorValidationError("La contraseña debe tener al menos 4 caracteres");
    }

    return new Trabajador(null, nombre.trim(), contrasena.trim());
  }

  static reconstruir(id_trabajador: number, nombre: string, contrasena: string): Trabajador {
    return new Trabajador(id_trabajador, nombre, contrasena);
  }

  actualizar(nombre: string, contrasena: string): void {
    if (!nombre || nombre.trim().length < 2) {
      throw new TrabajadorValidationError("Nombre inválido para actualización");
    }
    if (!contrasena || contrasena.trim().length < 4) {
      throw new TrabajadorValidationError("Contraseña inválida para actualización");
    }
    this._nombre = nombre.trim();
    this._contrasena = contrasena.trim();
  }
}