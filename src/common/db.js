import dns from "node:dns";
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config({ override: true });

// Configurar servidores DNS públicos
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const uri = process.env.MONGODB_URI;

if (!uri) {
    throw new Error("No se encontró la variable MONGODB_URI en el archivo .env");
}

const client = new MongoClient(uri);

let database;

export const connectToDB = async () => {
    try {
        await client.connect();

        database = client.db("cine-db");

        await database.command({ ping: 1 });

        console.log("Conexión exitosa a MongoDB Atlas");

        return database;

    } catch (error) {
        console.error("Error al conectar con MongoDB Atlas:", error);
        throw error;
    }
};

export const getDB = () => {
    if (!database) {
        throw new Error("La base de datos no está conectada");
    }

    return database;
};
