const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // sirve index.html, admin.html, css, etc.

const FILE = path.join(__dirname, 'encuestas.json');

// GET todas las encuestas
app.get('/api/encuestas', (req, res) => {
  fs.readFile(FILE, 'utf8', (err, data) => {
    if(err) return res.status(500).json({error:'No se pudo leer el archivo'});
    res.json(JSON.parse(data));
  });
});

// POST nueva encuesta
app.post('/api/encuestas', (req, res) => {
  const nuevaEncuesta = req.body;
  fs.readFile(FILE, 'utf8', (err, data) => {
    if(err) return res.status(500).json({error:'No se pudo leer el archivo'});
    const encuestas = JSON.parse(data);
    encuestas.push(nuevaEncuesta);
    fs.writeFile(FILE, JSON.stringify(encuestas, null, 2), err => {
      if(err) return res.status(500).json({error:'No se pudo guardar la encuesta'});
      res.json({message:'Encuesta guardada'});
    });
  });
});

// PUT borrar todas las encuestas
app.put('/api/encuestas', (req, res) => {
  fs.writeFile(FILE, '[]', err => {
    if(err) return res.status(500).json({error:'No se pudo borrar'});
    res.json({message:'Todas las encuestas borradas'});
  });
});

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
