const express = require('express');
const router = express.Router();
const Modeltarea = require('../models/tareasmodel');

//Obtener todas las tareas
router.get('/tareas',async(req,res)=>{
    try{
        const tareas = await Modeltarea.find();
        res.status(200).send(tareas);
    }catch(error){
        res.status(500).send({mensaje:'Error al obtener las tareas',error});
    }
});


//Obtener una tarea por Id
router.get('/tareas/:id',async (req,res)=>{
try{
    const tarea = await Modeltarea.findById(req.params.id);
    if(!tarea){ 
        return res.status(404).send({mensaje:'Tarea no encontrada'})

    }
    res.status(200).send(tarea);
   }catch (error){
    res.status(500).send({mensaje:'Error al obtener la tarea',error});
}
})

//Crear una tarea
router.post('/tareas',async (req,res)=>{
    const body = req.body;
    try{
        const nuevaTarea = await Modeltarea.create(body);
        res.status(201).send(nuevaTarea);
    }catch(error){
        res.status(400).send(error);
    }
});

//Actualizar una tarea
    router.put('/tareas/:id', async (req,res) =>{
        try{
            const tareaActualizada = await Modeltarea.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true})
            if(!tareaActualizada){
                return res.status(404).send({mensaje:"tarea no encontrada"});
            }
            res.status(200).send(tareaActualizada);
        }catch (error){
            res.status(400).send({mensaje:"Error al actualizar la tarea",error});
        }
    });

    //Eliminar una tarea por id
    router.delete('/tareas/:id',async (req,res) =>{
        try{
            const tareaEliminada = await Modeltarea.findOneAndDelete(req.params.id);
            if(!tareaEliminada){
                return send.status(404).send({mensaje:"tarea no encontrada"});

            }
            res.status(200).send({mensaje:"Tarea eliminada correctamente"});
        }catch (error){
            res.status(500).send({mensaje:"Error al elminar la tarea",error});
        }
    })

    module.exports = router;


    //---ENDPOINTS DE NEGOCIO--- //

    //Actualizar el estado de la tarea//

    router.put('/:id/estado', async (req, res) => {
        try {
          const { estado } = req.body;
      
          if (!["sin comenzar", "en proceso", "finalizado"].includes(estado)) {
            return res.status(400).json({ error: "Estado no válido" });
          }
      
          const tareaActualizada = await Tarea.findByIdAndUpdate(
            req.params.id,
            { estado },
            { new: true }
          );
      
          if (!tareaActualizada) {
            return res.status(404).json({ error: "Tarea no encontrada" });
          }
      
          res.json(tareaActualizada);
        } catch (error) {
          res.status(500).json({ error: error.message });
        }
      });
      