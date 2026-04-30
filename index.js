// Primer ejemplo
//  // configurar una ruta para solicitudes GET
//  // en la raíz de la url(/)
//  app.get("/", (req, res) => {
//      res.send("Hola este es mi primer servidor express!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!");
//  });
//  
//  otra ruta
//  app.get("/saludo", (req, res) => {
//      res.send("Este es otra ruta (end point) saludos!");
//  });
//  
//  // iniciar servidor
//  app.listen(PORT, () => {
//      console.log(`Servidor escuchado en http://localhost:${PORT}`);
//  });

// Segundo ejemplo
// const express = require("express");
// const app = express(); // crea un objeto
// const PORT = 3000;
// 
// const productos = [
//     {id: 1, nombre: "Laptop", precio: 3500, categoria: "tecnologia"},
//     {id: 2, nombre: "Mouse", precio: 80, categoria: "tecnologia"},
//     {id: 3, nombre: "Café", precio: 15, categoria: "alimentos"},
// ];
// 
// // configurar una ruta para solicitudes GET
// // en la raíz de la url(/)
// app.get("/", (req, res) => {
//     res.send("API de ejemplo con Express y Node.js");
// });
// 
// // otra ruta
// app.get("/productos", (req, res) => {
//     res.json(productos);
// });
// 
// // ruta para devolver un producto usando un id
// app.get("/productos/:id", (req, res) => {
//     // 10: indica que el numero debe ser interpretado en el 
//     // sistema decimal (base 10), que es el sistema numerico estandar
//     const id = parseInt(req.params.id, 10);
//     const producto = productos.find((p) => p.id === id);
//     if (!producto) {
//         return res.status(404).json({error:"Producto no encontrado"});
//     }
//     res.json(producto);
// });
// 
// // filtrar productos por categoría
// app.get("/buscar", (req, res) => {
//     const categoria = req.query.categoria;
//     if (!categoria) {
//         return res.status(404).json({error:"Categoria no valida"});
//     }
//     const resultados = productos.filter(
//         (p) => p.categoria.toLocaleLowerCase() === categoria.toLocaleLowerCase()
//     );
//     res.json(resultados);
// });
// 
// // iniciar servidor
// app.listen(PORT, () => {
//     console.log(`Servidor escuchado en http://localhost:${PORT}`);
// });

// Importa el módulo express 
// Express se usará para crear el servidor web y definir rutas
const express = require("express");
// En la variable app se guardan las funciones del servidor
const app = express();
// Importa el pool de conexión desde el archivo db.js
// Esto permite hacer consultas a la base de datos MySQL
const pool = require("./db");
// En este caso, el servidor escuchará en el puerto 3000
const PORT = 3000;

// Ruta raíz del servidor
// Cuando el usuario entra a "/". se ejecuta esta función
app.get("/", (req, res) => {
    // Envía una respuesta de texto simple al navegador
    res.send("API de productos con Node.js, Express y MySQL");
});

// Ruta para obtener todos los productos desde la base de datos
// Se usa async porque dentro se utilizará await
app.get("/productos", async (req, res) => {
    try {
        // Ejecuta la consulta SQL para obtener todos los registros de la tabla productos
        // El resultado se guarda en rows
        const [rows] = await pool.query("SELECT * FROM productos")
        // Devuelve los registros en formato JSON
        res.json(rows);
    } catch (error) {
        // Muestra el error en la consola del servidor
        console.error("Error al obtener los productos: ", error.message);
        // Envía una respuesta con estado 500 indicando error interno del servidor
        req.statusCode(500).json({ error: "Error al obtener productos" });
    }
});

// Ruta para obtener un producto específico según su ID
// ":id" indica que ese valos será variable
app.get("/productos/:id", async (req, res) => {
    // Obtiene el valor enviando en la URL y lo convierte a número entero
    // req.params.id trae el dato escrito en la ruta
    const id = parseInt(req.params.id, 10);
    try {
        // Ejecuta la consulta SQL para buscar un producto por su id
        // El signo ? se usa como parámetro seguro
        // El valor real se envía en el arreglo [id]
        const [rows] = await pool.query("SELECT * FROM productos WHERE id = ?", [id]);
        // Verifica si no se encontró ningún producto.
        // Si rows está vacío, responde con error 404.
        if (rows.length === 0) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }
        // Si sí encontró el producto, devuelve solo el primer resultado en JSON.
        res.json(rows[0]);
        // Si ocurre algún error durante la consulta, entra al catch.
    } catch (error) {
        // Muestra el error en la consola del servidor.
        console.error("Error al obtener producto:", error.message);
        // Devuelve una respuesta con estado 500.
        res.status(500).json({ error: "Error al obtener el producto" });
    }
});
// Inicia el servidor y lo deja escuchando en el puerto indicado.
app.listen(PORT, () => {
    // Muestra en la consola un mensaje indicando que el servidor está activo.
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
