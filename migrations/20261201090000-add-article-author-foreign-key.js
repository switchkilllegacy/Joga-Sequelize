'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.addConstraint('Articles', {
      fields: ['author_id'],
      type: 'foreign key',
      name: 'Articles_author_id_fkey',
      references: {
        table: 'Authors',
        field: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeConstraint(
      'Articles',
      'Articles_author_id_fkey',
    );
  },
};
