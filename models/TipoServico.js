import { DataTypes } from "sequelize";
import banco from "../Banco.js";

const TipoServico = banco.define('tipo_servico', {
    id_tipo_servico: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    descricao: {
        type: DataTypes.STRING,
        allowNull: false
    },
    valor_base: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    custo_adicional_hora: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
});

export default TipoServico;