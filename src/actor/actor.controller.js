import { ObjectId } from "mongodb";
import { getDB } from "../common/db.js";

// Variables globales para las colecciones
let actorCollection;
let peliculaCollection;

// Inicializar las colecciones después de conectar con MongoDB
export const initActorCollection = () => {
    const db = getDB();

    actorCollection = db.collection("actores");
    peliculaCollection = db.collection("peliculas");
};

// Agregar un actor
export const handleInsertActorRequest = async (req, res) => {
    try {
        const { idPelicula, nombre, edad, estaRetirado, premios } = req.body;

        // Validar los campos requeridos
        if (
            typeof idPelicula !== "string" ||
            typeof nombre !== "string" ||
            nombre.trim() === "" ||
            edad === undefined ||
            edad === null ||
            edad === "" ||
            !Number.isInteger(Number(edad)) ||
            Number(edad) < 0 ||
            typeof estaRetirado !== "boolean" ||
            !Array.isArray(premios) ||
            !premios.every(premio => typeof premio === "string")
        ) {
            return res.status(400).json({
                mensaje: "Los datos del actor son inválidos o están incompletos"
            });
        }

        // Validar el formato del ID de la película
        if (!ObjectId.isValid(idPelicula)) {
            return res.status(400).json({
                mensaje: "Id de película mal formado"
            });
        }

        // Comprobar que la película exista
        const pelicula = await peliculaCollection.findOne({
            _id: new ObjectId(idPelicula)
        });

        if (!pelicula) {
            return res.status(404).json({
                mensaje: "La película indicada no existe"
            });
        }

        // Construir el documento utilizando el schema Actor
        const nuevoActor = {
            _id: new ObjectId(),
            idPelicula: idPelicula,
            nombre: nombre.trim(),
            edad: Number(edad),
            estaRetirado: estaRetirado,
            premios: premios
        };

        return actorCollection.insertOne(nuevoActor)
            .then(resultado => {
                res.status(201).json({
                    mensaje: "Actor agregado correctamente",
                    actor: nuevoActor
                });
            })
            .catch(error => {
                res.status(500).json({
                    mensaje: "Error al agregar el actor",
                    error: error.message
                });
            });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error interno del servidor",
            error: error.message
        });
    }
};

// Obtener todos los actores
export const handleGetActoresRequest = async (req, res) => {
    try {
        return actorCollection.find({}).toArray()
            .then(actores => {
                res.status(200).json(actores);
            })
            .catch(error => {
                res.status(500).json({
                    mensaje: "Error al obtener los actores",
                    error: error.message
                });
            });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error interno del servidor",
            error: error.message
        });
    }
};

// Obtener un actor por su ID
export const handleGetActorByIdRequest = async (req, res) => {
    try {
        const id = req.params.id;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                mensaje: "Id mal formado"
            });
        }

        return actorCollection.findOne({
            _id: new ObjectId(id)
        })
            .then(actor => {
                if (!actor) {
                    return res.status(404).json({
                        mensaje: "Actor no encontrado"
                    });
                }

                res.status(200).json(actor);
            })
            .catch(error => {
                res.status(500).json({
                    mensaje: "Error al buscar el actor",
                    error: error.message
                });
            });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error interno del servidor",
            error: error.message
        });
    }
};

// Obtener actores por ID de película
export const handleGetActoresByPeliculaIdRequest = async (req, res) => {
    try {
        const idPelicula = req.params.pelicula;

        if (!ObjectId.isValid(idPelicula)) {
            return res.status(400).json({
                mensaje: "Id de película mal formado"
            });
        }

        return actorCollection.find({
            idPelicula: idPelicula
        }).toArray()
            .then(actores => {
                res.status(200).json(actores);
            })
            .catch(error => {
                res.status(500).json({
                    mensaje: "Error al obtener los actores de la película",
                    error: error.message
                });
            });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error interno del servidor",
            error: error.message
        });
    }
};