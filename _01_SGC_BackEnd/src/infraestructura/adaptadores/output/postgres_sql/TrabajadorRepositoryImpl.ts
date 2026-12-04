import { Pool } from "pg";
import type { ITrabajadorRepositoryPort } from "../../../../aplicacion/ports/output/ITrabajadorRepositoryPort";
import { Trabajador } from "../../../../dominio/entities/Trabajador";

export class TrabajadorRepositoryImpl implements ITrabajadorRepositoryPort {
  constructor(private db: Pool) {}

  private reconstruirTrabajador(row: any): Trabajador {
    return Trabajador.reconstruir(
      row.id_trabajador,
      row.nombre,
      row.contrasena
    );
  }

  async save(trabajador: Trabajador): Promise<Trabajador> {
    if (trabajador.id_trabajador === null) {
      const result = await this.db.query(
        `
        INSERT INTO trabajador(nombre, contrasena)
        VALUES($1, $2)
        RETURNING *
        `,
        [trabajador.nombre, trabajador.contrasena]
      );
      return this.reconstruirTrabajador(result.rows[0]);
    }

    const result = await this.db.query(
      `
      UPDATE trabajador
      SET nombre = $1,
          contrasena = $2
      WHERE id_trabajador = $3
      RETURNING *
      `,
      [trabajador.nombre, trabajador.contrasena, trabajador.id_trabajador]
    );
    return this.reconstruirTrabajador(result.rows[0]);
  }

  async findById(id_trabajador: number): Promise<Trabajador | null> {
    const result = await this.db.query(
      `
      SELECT *
      FROM trabajador
      WHERE id_trabajador = $1
      `,
      [id_trabajador]
    );

    if (result.rows.length === 0) {
      return null;
    }

    return this.reconstruirTrabajador(result.rows[0]);
  }

  async findAll(): Promise<Trabajador[]> {
    const result = await this.db.query(
      `
      SELECT *
      FROM trabajador
      `
    );
    return result.rows.map((row) => this.reconstruirTrabajador(row));
  }

  async deleteById(id_trabajador: number): Promise<void> {
    await this.db.query(
      `
      DELETE FROM trabajador
      WHERE id_trabajador = $1
      `,
      [id_trabajador]
    );
  }
}
