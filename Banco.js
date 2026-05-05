import { Sequelize } from "sequelize";

// conexão com banco
const banco = new Sequelize('banco1', 'postgres', 'postgres', {
  host: 'localhost',
  port: 5432,
  dialect: 'postgres',
  define: {
    timestamps: false,
    freezeTableName: true
  }
});

export default banco;