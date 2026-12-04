import { describe, expect, spyOn, test } from "bun:test";
import { TrabajadorDTO } from "../src/aplicacion/dto/TrabajadorDTO";
import { TrabajadorValidationError } from "../src/dominio/errors/TrabajadorValidationError";
import { handleCreateTrabajador } from "../src/infraestructura/adaptadores/input/http/CreateTrabajadorHandler";

const request = (body: unknown) =>
  new Request("http://localhost/trabajadores", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

describe("create-trabajador HTTP handler", () => {
  test("returns 201 when a valid trabajador is created", async () => {
    const response = await handleCreateTrabajador(
      request({ nombre: "Carlos Perez", contrasena: "clave123" }),
      async ({ nombre }) => new TrabajadorDTO(1, nombre),
    );

    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({
      id_trabajador: 1,
      nombre: "Carlos Perez",
    });
  });

  test("returns 400 for malformed create-trabajador input", async () => {
    const createTrabajador = async () => {
      throw new Error("Should not call create for invalid input");
    };

    const response = await handleCreateTrabajador(
      request({ nombre: 123, contrasena: "clave123" }),
      createTrabajador,
    );

    expect(response.status).toBe(400);
  });

  test("returns 400 for a domain validation error", async () => {
    const response = await handleCreateTrabajador(
      request({ nombre: "A", contrasena: "123" }),
      async () => {
        throw new TrabajadorValidationError("El nombre del trabajador debe tener al menos 2 caracteres");
      },
    );

    expect(response.status).toBe(400);
  });

  test("returns a generic 500 for unexpected errors", async () => {
    const errorLog = spyOn(console, "error").mockImplementation(() => {});
    try {
      const response = await handleCreateTrabajador(
        request({ nombre: "Carlos Perez", contrasena: "clave123" }),
        async () => {
          throw new Error("database connection details");
        },
      );
      expect(response.status).toBe(500);
      expect(await response.json()).toEqual({ error: "Internal Server Error" });
      expect(errorLog).toHaveBeenCalled();
    } finally {
      errorLog.mockRestore();
    }
  });
});
