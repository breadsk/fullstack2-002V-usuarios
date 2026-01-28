
const usuarios = [
    {id:1,nombre:'Kakaroto'},
    {id:2,nombre:'Vegeta'},
    {id:3,nombre:'Nappa'},
    {id:4,nombre:'Raditz'}
]

const listarUsuarios = () => {    
    return res.status(200).json({
        status:'ok',
        usuarios
    });
}

module.exports = {
    listarUsuarios,
}