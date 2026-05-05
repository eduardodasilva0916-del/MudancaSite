import { DataTypes } from "sequelize";
import banco from "../Banco.js";
import TipoServico from "./TipoServico.js";

const PedidoMudanca = banco.define('pedido_mudanca', {
    id_pedido: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    cliente: {
        type: DataTypes.STRING,
        allowNull: false
    },
    data_horario_inicio: {
        type: DataTypes.DATE,
        allowNull: false
    },
    data_horario_termino: {
        type: DataTypes.DATE,
        allowNull: false
    },
    valor_final: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true
    },
    id_tipo_servico: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

export default PedidoMudanca;