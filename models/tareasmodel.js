const mongoose = require('mongoose');

//Definir el esquema de libros

const tareaSchema = new mongoose.Schema(
    {

    nombre:{ 
        type:String,
        require:true,
    },
    fechatarea:{
        type:String,
        require:true,
   
    },
    estado:{
        type:String,
        enum:["sin comenzar","en proceso", "finalizado"],
        default:"sin comenzar",
    },
    },
    {
    timestamps:true, //Añadir fechas de creacion y modificacion automaticamente
    }

    );

const Modeltarea = mongoose.model("tarea",tareaSchema);
module.exports = Modeltarea;
