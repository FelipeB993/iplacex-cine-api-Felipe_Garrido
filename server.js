import express from "express";
import cors from "cors";

import { connectToDB } from "./src/common/db.js";
import peliculaRoutes from "./src/pelicula/pelicula.routes.js";
import actorRoutes from "./src/actor/actor.routes.js";

import { initPeliculaCollection } from "./src/pelicula/pelicula.controller.js";
import { initActorCollection } from "./src/actor/actor.controller.js";

const app = express();

const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta principal
app.get("/", (req, res) => {
    res.status(200).send("Bienvenido al cine Iplacex");
});

// Rutas de la API
app.use("/api", peliculaRoutes);
app.use("/api", actorRoutes);

// Iniciar servidor después de conectar con MongoDB
const startServer = async () => {
    try {
        await connectToDB();

        // Inicializar las colecciones
        initPeliculaCollection();
        initActorCollection();

        console.log("Colecciones inicializadas correctamente");

        app.listen(PORT, () => {
            console.log(`Servidor Express iniciado en el puerto ${PORT}`);
        });

    } catch (error) {
        console.error("No fue posible iniciar la aplicación:", error);
        process.exit(1);
    }
};

startServer();