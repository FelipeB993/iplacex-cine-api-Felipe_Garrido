import { ObjectId } from "mongodb";
import { getDB } from "../common/db.js";

// Variable global que referencia la colección de películas
let peliculaCollection;

// Inicializar la colección después de conectar con MongoDB
export const initPeliculaCollection = () => {
    peliculaCollection = getDB().collection("peliculas");
};

// Agregar una película
export const handleInsertPeliculaRequest = async (req, res) => {

    try {
        const { nombre, generos, anioEstreno } = req.body;

        // Validar los campos requeridos
        if (
            typeof nombre !== "string" ||
            nombre.trim() === "" ||
            !Array.isArray(generos) ||
            !generos.every(genero => typeof genero === "string") ||
            anioEstreno === undefined ||
            anioEstreno === null ||
            anioEstreno === "" ||
            !Number.isInteger(Number(anioEstreno))
        ) {
            return res.status(400).json({
                mensaje: "Los datos de la película son inválidos o están incompletos"
            });
        }

        // Construir el documento usando el schema Pelicula
        const nuevaPelicula = {
            _id: new ObjectId(),
            nombre: nombre,
            generos: generos,
            anioEstreno: Number(anioEstreno)
        };

        return peliculaCollection.insertOne(nuevaPelicula)
            .then(resultado => {
                res.status(201).json({
                    mensaje: "Película agregada correctamente",
                    pelicula: nuevaPelicula
                });
            })
            .catch(error => {
                res.status(500).json({
                    mensaje: "Error al agregar la película",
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

// Obtener todas las películas
export const handleGetPeliculasRequest = async (req, res) => {
    try {
        return peliculaCollection.find({}).toArray()
            .then(peliculas => {
                res.status(200).json(peliculas);
            })
            .catch(error => {
                res.status(500).json({
                    mensaje: "Error al obtener las películas",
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

// Obtener una película por su ID
export const handleGetPeliculaByIdRequest = async (req, res) => {
    try {
        const id = req.params.id;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                mensaje: "Id mal formado"
            });
        }

        return peliculaCollection.findOne({ _id: new ObjectId(id) })
            .then(pelicula => {
                if (!pelicula) {
                    return res.status(404).json({
                        mensaje: "Película no encontrada"
                    });
                }

                res.status(200).json(pelicula);
            })
            .catch(error => {
                res.status(500).json({
                    mensaje: "Error al buscar la película",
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

// Actualizar una película por su ID
export const handleUpdatePeliculaByIdRequest = async (req, res) => {
    try {
        const id = req.params.id;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                mensaje: "Id mal formado"
            });
        }

        const { nombre, generos, anioEstreno } = req.body;
        const datosActualizados = {};
        
        if (nombre !== undefined) {
            if (typeof nombre !== "string" || nombre.trim() === "") {
                return res.status(400).json({
                    mensaje: "El nombre debe ser un texto válido"
                });
            }
            datosActualizados.nombre = nombre.trim();
        }
        if (generos !== undefined) {
            if (
                !Array.isArray(generos) ||
                !generos.every(genero => typeof genero === "string")
            ) {
                return res.status(400).json({
                    mensaje: "Los géneros deben ser una lista de textos"
                });
            }
            
            datosActualizados.generos = generos;
        }
        
        if (anioEstreno !== undefined) {
            if (
                anioEstreno === null ||
                anioEstreno === "" ||
                !Number.isInteger(Number(anioEstreno))
            ) {
                return res.status(400).json({
                    mensaje: "El año de estreno debe ser un número entero"
                });
            }
            datosActualizados.anioEstreno = Number(anioEstreno);
        }

        if (Object.keys(datosActualizados).length === 0) {
            return res.status(400).json({
                mensaje: "Debe ingresar al menos un campo para actualizar"
            });
        }

        return peliculaCollection.updateOne(
            { _id: new ObjectId(id) },
            { $set: datosActualizados }
        )
            .then(resultado => {
                if (resultado.matchedCount === 0) {
                    return res.status(404).json({
                        mensaje: "Película no encontrada"
                    });
                }

                res.status(200).json({
                    mensaje: "Película actualizada correctamente"
                });
            })
            .catch(error => {
                res.status(500).json({
                    mensaje: "Error al actualizar la película",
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

// Eliminar una película por su ID
export const handleDeletePeliculaByIdRequest = async (req, res) => {
    try {
        const id = req.params.id;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                mensaje: "Id mal formado"
            });
        }

        return peliculaCollection.deleteOne({ _id: new ObjectId(id) })
            .then(resultado => {
                if (resultado.deletedCount === 0) {
                    return res.status(404).json({
                        mensaje: "Película no encontrada"
                    });
                }

                res.status(200).json({
                    mensaje: "Película eliminada correctamente"
                });
            })
            .catch(error => {
                res.status(500).json({
                    mensaje: "Error al eliminar la película",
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