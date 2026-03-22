const express = require('express');
const hbs = require('hbs');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000;


app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'src', 'views'));
hbs.registerPartials(path.join(__dirname, 'src', 'partials'));

// LIBRO DE VISITAS
// GET mostrar mensajes + formulario
app.get('/', (req, res) => {
  const data = fs.readFileSync('mensajes.json', 'utf-8');
  const mensajes = JSON.parse(data);

  let lista = '';

  for (let i = 0; i < mensajes.length; i++) {
    lista += `<li><strong>${mensajes[i].usuario}:</strong> ${mensajes[i].mensaje}</li>`;
  }

  res.send(`
    <h1>Libro de Visitas</h1>

    <form action="/nuevo-mensaje" method="POST">
      <input type="text" name="usuario" placeholder="Tu nombre"><br><br>
      <textarea name="mensaje" placeholder="Mensaje"></textarea><br><br>
      <button>Enviar</button>
    </form>

    <h2>Mensajes:</h2>
    <ul>${lista}</ul>
  `);
});


// POST guardar mensaje
app.post('/nuevo-mensaje', (req, res) => {
  const data = fs.readFileSync('mensajes.json', 'utf-8');
  const mensajes = JSON.parse(data);

  const nuevo = {
    usuario: req.body.usuario,
    mensaje: req.body.mensaje
  };

  mensajes.push(nuevo);

  fs.writeFileSync('mensajes.json', JSON.stringify(mensajes));

  res.redirect('/');
});


// RUTA ANTERIOR
// perfil
app.get('/perfil', (req, res) => {
  res.render('perfil', {
    nombre: 'Ana',
    profesion: 'Desarrolladora Web'
  });
});

// dashboard
app.get('/dashboard', (req, res) => {
  res.render('dashboard', {
    user: { name: 'Carlos', isAdmin: true },
    projects: []
  });
});


// servidor
app.listen(port, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});