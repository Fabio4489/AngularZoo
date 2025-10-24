const express = require('express');
const bodyParser = require('body-parser');
const Animale = require('./animale.model');
const cors = require('cors');                 //Importo le CORS

const app = express();

app.use(cors());                              //Utilizzo le CORS
app.use(cors({
  origin: 'http://localhost:4200'             //ABILITO LA 4200
}));
const port = 3000;

app.use(bodyParser.json());

// Dati di esempio
let animali = [    
    { id: "1", nome: "Rex", specie: "Cane", peso: 25, peli: true, provenienza: "Italia" },
    { id: "2", nome: "Micio", specie: "Gatto", peso: 4.5, peli: true, provenienza: "Spagna" },
    { id: "3", nome: "Kira", specie: "Pappagallo", peso: 0.9, peli: false, provenienza: "Brasile" }
];

// POST - Aggiungi uno studente
app.post('/animali', (req, res) => {
  const { id, specie, nome, peso, peli, provenienza } = req.body;
  if (!id) {
    return res.status(400).json({ error: 'ID obbligatorio' });
  }
  if (animali.find(a => a.id === id)) {
    return res.status(409).json({ error: 'ID già esistente' });
  }
  const nuovoAnimale = new Animale(id, specie, nome, peso, peli, provenienza);
  animali.push(nuovoAnimale);
  res.status(201).json(nuovoAnimale);
});

// GET ALL - Ottieni tutti gli studenti
app.get('/animali', (req, res) => {
  res.json(animali);
});

// GET - Ottieni uno studente per matricola
app.get('/animali/:id', (req, res) => {
  const animale = animali.find(a => a.id === req.params.id);
  if (!animale) {
    return res.status(404).json({ error: 'Animle non trovato' });
  }
  res.json(animale);
});

// DELETE - Elimina uno studente per matricola
app.delete('/animali/:id', (req, res) => {
  const index = animali.findIndex(a => a.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Animale non trovato' });
  }
  const rimosso = animali.splice(index, 1)[0];
  res.json(rimosso);
});

app.listen(port, () => {
  console.log(`✅ Server avviato su http://localhost:${port}`);
});

app.put('/animali/:id', (req, res) => {
  const id = req.params.id;
  const { specie, nome, peso, peli, provenienza } = req.body;

  // Trova lo studente con la matricola indicata
  const animale = animali.find(a => a.id === id);
  if (!animale) {
    return res.status(404).json({ error: 'Studente non trovato' });
  }

  // Aggiorna solo i campi passati nel body
  if (nome) animale.nome = nome;
  if (specie) animale.specie = specie;
  if (peso) animale.peso = peso;
  if (peli) animale.peli = peli;
  if (provenienza) animale.provenienza = provenienza;

  res.json({
    message: 'Animale aggiornato con successo',
    animaleAggiornato: animale
  });
});