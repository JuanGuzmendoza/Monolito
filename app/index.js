import sequelize from './config/db.js';
import User from './models/User.js';

(async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión exitosa.');

    // Crea las tablas si no existen
    await sequelize.sync(); 
    console.log('Modelos sincronizados.');

    // Ejemplo: insertar un usuario
    const newUser = await User.create({ username: 'Juan', email: 'juan@example.com' });
    console.log('Usuario creado:', newUser.toJSON());

  } catch (error) {
    console.error('Error al conectar:', error);
  } finally {
    await sequelize.close();
  }
})();
