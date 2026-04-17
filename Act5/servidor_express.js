import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const puerto = 1984;

// Configuración para manejar rutas de archivos en módulos ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* MI OPINIÓN SOBRE EXPRESS:
   Me parece mejor comparado con el módulo http nativo. 
   1. El ruteo es mucho más legible (app.get en lugar de ifs anidados).
   2. res.json() y res.sendFile() nos ahorran configurar encabezados y leer archivos manualmente.
   3. Es extremadamente flexible para crecer el proyecto con middlewares.
*/

// Middleware para servir archivos estáticos (imágenes, CSS, etc.)
// Esto permite que el navegador acceda a la foto del árbol
app.use(express.static('public'));

// --- RUTAS DE API (JSON) ---

app.get('/api/mascotas', (req, res) => {
    // Express hace el stringify automáticamente con .json()
    const mascotas = [
        { "nombre": "Pikachu", "color": "Amarillo" },
        { "nombre": "Bulbasaur", "color": "Verde" },
        { "nombre": "Squirtle", "color": "Azul" } // ¡Uno más para el equipo!
    ];
    res.json(mascotas);
});

app.get('/api/adoptantes', (req, res) => {
    const adoptantes = [
        { "nombre": "Ana García", "edad": 30 },
        { "nombre": "Carlos López", "edad": 25 }
    ];
    res.json(adoptantes);
});

// --- RUTAS DE VISTA (HTML) ---

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'bienvenida.html'));
});

app.get('/mascotas', (req, res) => {
    res.sendFile(path.join(__dirname, 'mascotas.html'));
});

app.get('/adoptantes', (req, res) => {
    res.sendFile(path.join(__dirname, 'adoptantes.html'));
});

app.get('/equipo', (req, res) => {
    res.sendFile(path.join(__dirname, 'equipo.html'));
});

app.get('/opinion', (req, res) => {
    res.sendFile(path.join(__dirname, 'opinion.html'));
});

// Nueva ruta: Foto del árbol de la universidad
app.get('/arbol', (req, res) => {
    // Aquí enviamos una respuesta HTML que contiene la imagen y el nombre científico
    res.send(`
        <h1>Árbol de la Universidad</h1>
        <img src="/arbol_universidad.jpg" alt="Árbol" style="width:500px; border-radius:10px;">
        <p><strong>Nombre científico:</strong> <em>Jacaranda mimosifolia</em></p>
        <p>Este ejemplar es un ícono de los paisajes universitarios en Jalisco.</p>
        <a href="/">Volver al inicio</a>
    `);
});

// --- MANEJO DE 404 ---

app.use((req, res) => {
    res.status(404).send('¡Oops! Esta página se fue de vacaciones. ¿Quieres buscarla en otro lugar?');
});

app.listen(puerto, () => {
    console.log(`Servidor Express corriendo en http://localhost:${puerto}`);
});