const mongoose = require('mongoose');
mongoose.set("strictQuery",true);//false

const dbconnect = async () => {
    try{
        await mongoose.connect("mongodb://localhost:27017/dbListadetareas");
        console.log('Conexion a la base fue exitosa');
    } catch (error) {
       console.error('Error en la conexion a la base de datos',error);
       process.exit(1);

    }
};

module.exports=dbconnect;
