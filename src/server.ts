import express from 'express'
import router from './router';
import db from './config/db'

async function connectionDB() {
    try {
        await db.authenticate
        db.sync()
        console.log("Conexion Existosa");
        
    } catch (error) {
        console.log(error);
        console.log("Hubo un error al conectar");
        
        
    }
}

connectionDB();

const server = express();
server.use(express.json());
server.use('/Api', router);
export default server;