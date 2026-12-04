// ======================================================
// index.ts
// Arquitectura Hexagonal + Bun + PostgreSQL
// ======================================================

import { db } from "./infraestructura/database/postgres";

// --- USUARIO IMPORTS ---
import { UsuarioRepositoryImpl } from "./infraestructura/adaptadores/output/postgres_sql/UsuarioRepositoryImpl";
import { UsuarioService } from "./aplicacion/services/UsuarioService";
import { UsuarioController } from "./infraestructura/adaptadores/input/http/UsuarioController";
import { handleCreateUsuario } from "./infraestructura/adaptadores/input/http/CreateUsuarioHandler";
import { EliminarUsuarioUseCase } from "./aplicacion/caso_uso/usuario/eliminar_usuarios/EliminarUsuarioUseCase";
import { ActualizarUsuarioUseCase } from "./aplicacion/caso_uso/usuario/actualizar_usuarios/ActualizarUsuarioUseCase";
import { CrearUsuarioUseCase } from "./aplicacion/caso_uso/usuario/crear_usuario/CrearUsuarioUseCase";
import { ObtenerUsuarioUseCase } from "./aplicacion/caso_uso/usuario/obtener_usuario/ObtenerUsuarioUseCase";
import { ListarUsuariosUseCase } from "./aplicacion/caso_uso/usuario/listar_usuarios/ListarUsuariosUseCase";
import { ActualizarUsuarioRequest } from "./aplicacion/dto/ActualizarUsuarioRequest";

// --- TRABAJADOR IMPORTS ---
import { TrabajadorRepositoryImpl } from "./infraestructura/adaptadores/output/postgres_sql/TrabajadorRepositoryImpl";
import { TrabajadorService } from "./aplicacion/services/TrabajadorService";
import { TrabajadorController } from "./infraestructura/adaptadores/input/http/TrabajadorController";
import { handleCreateTrabajador } from "./infraestructura/adaptadores/input/http/CreateTrabajadorHandler";
import { CrearTrabajadorUseCase } from "./aplicacion/caso_uso/trabajador/crear_trabajador/CrearTrabajadorUseCase";
import { ObtenerTrabajadorUseCase } from "./aplicacion/caso_uso/trabajador/obtener_trabajador/ObtenerTrabajadorUseCase";
import { ListarTrabajadoresUseCase } from "./aplicacion/caso_uso/trabajador/listar_trabajadores/ListarTrabajadoresUseCase";
import { ActualizarTrabajadorUseCase } from "./aplicacion/caso_uso/trabajador/actualizar_trabajador/ActualizarTrabajadorUseCase";
import { EliminarTrabajadorUseCase } from "./aplicacion/caso_uso/trabajador/eliminar_trabajador/EliminarTrabajadorUseCase";
import { ActualizarTrabajadorRequest } from "./aplicacion/dto/ActualizarTrabajadorRequest";

/*
==================================================
DEPENDENCY INJECTION - USUARIO
==================================================
*/

const usuarioRepository = new UsuarioRepositoryImpl(db);

const crearUsuarioUseCase = new CrearUsuarioUseCase(usuarioRepository);
const obtenerUsuarioUseCase = new ObtenerUsuarioUseCase(usuarioRepository);
const listarUsuariosUseCase = new ListarUsuariosUseCase(usuarioRepository);
const actualizarUsuarioUseCase = new ActualizarUsuarioUseCase(usuarioRepository);
const eliminarUsuarioUseCase = new EliminarUsuarioUseCase(usuarioRepository);

const usuarioService = new UsuarioService(
  crearUsuarioUseCase,
  obtenerUsuarioUseCase,
  listarUsuariosUseCase,
  actualizarUsuarioUseCase,
  eliminarUsuarioUseCase
);

const usuarioController = new UsuarioController(usuarioService);

/*
==================================================
DEPENDENCY INJECTION - TRABAJADOR
==================================================
*/

const trabajadorRepository = new TrabajadorRepositoryImpl(db);

const crearTrabajadorUseCase = new CrearTrabajadorUseCase(trabajadorRepository);
const obtenerTrabajadorUseCase = new ObtenerTrabajadorUseCase(trabajadorRepository);
const listarTrabajadoresUseCase = new ListarTrabajadoresUseCase(trabajadorRepository);
const actualizarTrabajadorUseCase = new ActualizarTrabajadorUseCase(trabajadorRepository);
const eliminarTrabajadorUseCase = new EliminarTrabajadorUseCase(trabajadorRepository);

const trabajadorService = new TrabajadorService(
  crearTrabajadorUseCase,
  obtenerTrabajadorUseCase,
  listarTrabajadoresUseCase,
  actualizarTrabajadorUseCase,
  eliminarTrabajadorUseCase
);

const trabajadorController = new TrabajadorController(trabajadorService);

/*
==================================================
HELPER JSON RESPONSE
==================================================
*/

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

/*
==================================================
SERVIDOR
==================================================
*/

const server = Bun.serve({
  port: 4001,

  async fetch(req) {
    try {
      const url = new URL(req.url);
      const pathname = url.pathname;
      const method = req.method;

      console.log(`\n${method} ${pathname}`);

      if (pathname === "/health") {
        if (method !== "GET") {
          return json({ error: "Method Not Allowed" }, 405);
        }

        try {
          await db.query("SELECT 1");
          return json({ status: "ok" });
        } catch (error) {
          console.error("Health check failed:", error);
          return json({ status: "unavailable" }, 503);
        }
      }

      /*
      ==========================================
      /usuarios
      ==========================================
      */

      if (pathname === "/usuarios") {
        if (method === "GET") {
          console.log("dispatching list of users");
          const usuarios = await usuarioController.listarUsuarios();
          return json(usuarios);
        }

        if (method === "POST") {
          return handleCreateUsuario(req, (dtoUser) =>
            usuarioController.crearUsuario(dtoUser)
          );
        }

        return json({ error: "Method Not Allowed" }, 405);
      }

      if (pathname.startsWith("/usuarios/")) {
        const idStr = pathname.split("/")[2];
        const id = Number(idStr);

        if (!Number.isInteger(id) || id <= 0) {
          return json({ error: "ID inválido" }, 400);
        }

        if (method === "GET") {
          const usuario = await usuarioController.obtenerUsuario(id);
          if (!usuario) {
            return json({ error: "Usuario no encontrado" }, 404);
          }
          return json(usuario);
        }

        if (method === "PUT") {
          const body = (await req.json()) as any;
          const nombre = body?.nombre?.trim();
          const email = body?.email?.trim();

          if (!nombre || !email) {
            return json({ error: "nombre y email son obligatorios" }, 400);
          }

          try {
            const dtoActualizarUsuario = new ActualizarUsuarioRequest(id, nombre, email);
            const usuario = await usuarioController.actualizarUsuario(dtoActualizarUsuario);
            return json(usuario);
          } catch (error: any) {
            return json({ error: error.message }, 404);
          }
        }

        if (method === "DELETE") {
          try {
            const usuario = await usuarioController.obtenerUsuario(id);
            if (!usuario) {
              return json({ error: "Usuario no encontrado" }, 404);
            }
            await usuarioController.eliminarUsuario(id);
            return json({ message: "Usuario eliminado", usuario });
          } catch (error: any) {
            return json({ error: error.message }, 500);
          }
        }

        return json({ error: "Method Not Allowed" }, 405);
      }

      /*
      ==========================================
      /trabajadores
      ==========================================
      */

      if (pathname === "/trabajadores") {
        if (method === "GET") {
          const trabajadores = await trabajadorController.listarTrabajadores();
          return json(trabajadores);
        }

        if (method === "POST") {
          return handleCreateTrabajador(req, (dtoTrabajador) =>
            trabajadorController.crearTrabajador(dtoTrabajador)
          );
        }

        return json({ error: "Method Not Allowed" }, 405);
      }

      if (pathname.startsWith("/trabajadores/")) {
        const idStr = pathname.split("/")[2];
        const id_trabajador = Number(idStr);

        if (!Number.isInteger(id_trabajador) || id_trabajador <= 0) {
          return json({ error: "ID inválido" }, 400);
        }

        if (method === "GET") {
          const trabajador = await trabajadorController.obtenerTrabajador(id_trabajador);
          if (!trabajador) {
            return json({ error: "Trabajador no encontrado" }, 404);
          }
          return json(trabajador);
        }

        if (method === "PUT") {
          const body = (await req.json()) as any;
          const nombre = body?.nombre?.trim();
          const contrasena = body?.contrasena?.trim();

          if (!nombre || !contrasena) {
            return json({ error: "nombre y contrasena son obligatorios" }, 400);
          }

          try {
            const dtoActualizarTrabajador = new ActualizarTrabajadorRequest(
              id_trabajador,
              nombre,
              contrasena
            );
            const trabajador = await trabajadorController.actualizarTrabajador(
              dtoActualizarTrabajador
            );
            return json(trabajador);
          } catch (error: any) {
            return json({ error: error.message }, 404);
          }
        }

        if (method === "DELETE") {
          try {
            const trabajador = await trabajadorController.obtenerTrabajador(id_trabajador);
            if (!trabajador) {
              return json({ error: "Trabajador no encontrado" }, 404);
            }
            await trabajadorController.eliminarTrabajador(id_trabajador);
            return json({ message: "Trabajador eliminado", trabajador });
          } catch (error: any) {
            return json({ error: error.message }, 500);
          }
        }

        return json({ error: "Method Not Allowed" }, 405);
      }

      /*
      ==========================================
      RUTA NO ENCONTRADA
      ==========================================
      */

      return json({ error: "Ruta no encontrada" }, 404);
    } catch (error) {
      console.error("\n❌ ERROR INTERNO");
      console.error(error);
      return json({ error: "Internal Server Error" }, 500);
    }
  },
});

console.log(`
🚀 Microservicio ejecutándose
🌐 http://localhost:${server.port}
`);
