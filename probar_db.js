const pool = require("./db");
// Declara una función asíncrona llamada probarConexion.
// Se usa async porque dentro de ella se utilizará await.
// async = “esta función sabe trabajar con tareas que demoran”
// await = “espera aquí hasta que termine esa tarea”
async function probarConexion() {
    try {
        // Ejecuta una consulta SQL de prueba en MySQL.
        // "SELECT 1 + 1 AS resultado" solo sirve para comprobar
        // que la conexión funciona correctamente.
        // El resultado se guarda en rows.
        const [rows] = await pool.query("SELECT 1 + 1 AS resultado");
        console.log("Conexión exitosa a MySQL. Resultado:", rows[0].resultado);
    } catch (error) {
        console.error("Error al conectar a MySQL:", error.message);
        // El bloque finally se ejecuta siempre,
        // haya ocurrido error o no.
    } finally {
        // Cierra el pool de conexiones.
        // Esto es útil cuando el archivo solo se usa para una prueba aislada.
        await pool.end();
    }
}
// Llama a la función para que se ejecute.
probarConexion();
