import express from "express";

import {
    handleInsertActorRequest,
    handleGetActoresRequest,
    handleGetActorByIdRequest,
    handleGetActoresByPeliculaIdRequest
} from "./actor.controller.js";

// Crear instancia del enrutador
const actorRoutes = express.Router();

// Agregar un actor
actorRoutes.post("/actor", handleInsertActorRequest);

// Obtener todos los actores
actorRoutes.get("/actores", handleGetActoresRequest);

// Obtener un actor por su ID
actorRoutes.get("/actor/:id", handleGetActorByIdRequest);

// Obtener actores asociados a una película
actorRoutes.get("/actores/pelicula/:pelicula", handleGetActoresByPeliculaIdRequest);

export default actorRoutes;