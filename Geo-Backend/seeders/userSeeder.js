'use strict';
const bcrypt = require('bcryptjs'); 

module.exports = {
  async up(queryInterface, Sequelize) {
    // Hash the passwords before inserting
    const hashedPassword = await bcrypt.hash('w=HkoDD6C_', 10);

    await queryInterface.bulkInsert(
      'users',
      [
        {
          email: 'sampleuser@mail.com',
          password: hashedPassword,
          "createdAt": new Date(),
          "updatedAt": new Date() 
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', null, {});
  },
};
