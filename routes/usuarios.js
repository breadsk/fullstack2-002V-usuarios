const express = require('express');
const router = express.Router();
const listarUsuarios = require('../controller/usuariosController');



router.get('/',listarUsuarios);

router.get('/:id',(req,res)=> {
    let id = req.params.id;    
    let usuario = existeUsuario(id);
    
    if(!usuario){
        res.status(404).json({
            status:'error',
            msg:'No hay usuario con ese id'
        });
    } else {
        res.status(200).json({
            status:'ok',
            usuario
        });
    }
})

router.post('/',(req,res) => {
    let nombre = req.body.nombre;
    const usuario = {
        id: usuarios.length + 1,
        nombre
    }
    usuarios.push(usuario);
    return res.status(200).json({
        status:'ok',
        nombre
    });
})

router.put('/:id',(req,res) => {
    //1.Ver si existe el usuario
    let usuario = existeUsuario(req.params.id);  
    //2.Manejar si no existe un usuario con ese id
    if(!usuario){
        return res.status(404).json({
            status:'nok',
            msg:`No hay un usuario con ese ID ${req.params.id}`
        });
    }
    //Si existe nunca entra al if y lo edita
    usuario.nombre = req.body.nombre;
    return res.status(200).json({
        status:'ok',
        usuario
    })
})

router.delete('/:id',(req,res)=> {
    //Encontrar usuario
    let usuario = existeUsuario(req.params.id);
    if(!usuario){
        return res.status(404).json({
            status:'nok',
            msg:'No existe usuario con ese id'
        });
    }
    const index = usuarios.indexOf(usuario);
    usuarios.splice(index,1);
    return res.status(200).json({
        status:'ok',
        msg:'Usuario Eliminado'
    });
})

function existeUsuario(id){
    return usuarios.find((u) => {
        return u.id === parseInt(id)
    });
}

module.exports = router;