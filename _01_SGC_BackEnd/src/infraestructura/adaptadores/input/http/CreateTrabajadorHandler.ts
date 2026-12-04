import { CreateTrabajadorRequest } from "../../../../aplicacion/dto/CreateTrabajadorRequest";
import { TrabajadorDTO } from "../../../../aplicacion/dto/TrabajadorDTO";
import { TrabajadorValidationError } from "../../../../dominio/errors/TrabajadorValidationError";

type CreateTrabajador = (request: CreateTrabajadorRequest) => Promise<TrabajadorDTO>;

function json(data: unknown, status: number): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export async function handleCreateTrabajador(
  request: Request,
  createTrabajador: CreateTrabajador,
): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "El cuerpo debe ser JSON válido" }, 400);
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return json({ error: "nombre y contrasena son obligatorios" }, 400);
  }

  const payload = body as Record<string, unknown>;
  if (typeof payload.nombre !== "string" || typeof payload.contrasena !== "string") {
    return json({ error: "nombre y contrasena son obligatorios" }, 400);
  }

  const nombre = payload.nombre.trim();
  const contrasena = payload.contrasena.trim();
  if (!nombre || !contrasena) {
    return json({ error: "nombre y contrasena son obligatorios" }, 400);
  }

  try {
    const trabajador = await createTrabajador(new CreateTrabajadorRequest(nombre, contrasena));
    return json(trabajador, 201);
  } catch (error) {
    if (error instanceof TrabajadorValidationError) {
      return json({ error: error.message }, 400);
    }

    console.error("Unexpected error creating trabajador:", error);
    return json({ error: "Internal Server Error" }, 500);
  }
}
