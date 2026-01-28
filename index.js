//Node-Express
const express = require('express');
const app = express();

//Routes
const usuarios = require('./routes/usuarios');

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/api/usuarios',usuarios)

const port = 5000;

app.listen(port, ()=> {
    console.log(`Servidor escuchando en el puerto: ${port}`);
})