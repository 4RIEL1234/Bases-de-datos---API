const sequelize = require('./database');

//Funcion para probar la conexion

async function testConnection() {
    try {
        // Intentar la conexion a la base de datos
        await sequelize.authenticate();
        console.log('Conexion a MySQL exitosa!');

        // Mostar informacion de la conexion

        console.log(`Base de datos: ${sequelize.config.database}`);
        console.log(`Host: ${sequelize.config.host}:${sequelize.config.port}`);

    } catch (error) {
        console.error('Error al conectar con MySQL:', error.message);
        if (error.message.includes('ECONREFUSED')) {
            console.log('Solucion: Verifica que MySQL este ejecutandose');
        }
        if (error.message.includes('Access denied')) {
            console.log('Solucion: Verifica usuario y contraseña')
        }

    }
}

testConnection();