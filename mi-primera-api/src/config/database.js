const { Sequelize } = require("sequelize"); 


// Configuracion de la conexion a MySQL

const sequelize = new Sequelize({
    dialect: 'mysql',
    host: 'localhost', //Antes estaba 'localhost'
    port: 3306,
    username: 'root',
    password: 'Abc#12d4',
    database: 'autogo_alquiler',

    //Configuraciones adicionales

    logging:  console.log,
    timezone: '-03:00',

    // Configuraciones del pool de conexiones

    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
});

module.exports = sequelize;