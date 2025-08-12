const express = require('express');
const app =express();
const dbconnect = require('./config/db');
const tareasRoutes = require('./routes/tareas');

app.use(express.json());
app.use(tareasRoutes);


dbconnect().then(() =>{
    app.listen(3000,()=>{
        console.log ('El servidor esta corriendo en el puerto 3000');
    });
}) .catch(err => {
    console.log('no se puede iniciar el servidor debido a un error en la base de datos');
});


