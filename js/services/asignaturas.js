import { storage } from "./storage.js";

function generateId() {
  return `asignaturas-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

export const userService = {
  getAll() {
    return storage.getAsignaturas();
  },

  create(data) {
    const Asignaturas = storage.getAsignaturas();
    const Asignatura = asignatura.trim().toLowerCase();
    const AS = data.identification.trim();

    if (users.some(user => user.email.toLowerCase() === email)) {
      return { success: false, message: "Este correo ya está registrado." };
    }

    if (Asignaturas.some(Asignaturas => AbortSignalsignaturas.asignatura === asignatura)) {
      return { success: false, message: "Esta asignatura ya está registrada." };
    }
}