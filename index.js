import express from "express";
import banco from "./Banco.js";
import TipoServicoController from "./controllers/TipoServicoController.js";
import PedidoController from "./controllers/PedidoController.js";
import TipoServico from "./models/TipoServico.js";
import PedidoMudanca from "./models/PedidoMudanca.js";

PedidoMudanca.belongsTo(TipoServico, { foreignKey: 'id_tipo_servico' });


try {
    await banco.authenticate();
    console.log('Conexão com o PostgreSQL (banco1) estabelecida com sucesso!');
} catch (error) {
    console.error('Não foi possível conectar ao banco de dados:', error);
}

const api = express();
api.use(express.json());

api.get('/', (req, res) => {
    res.json('API Sistema de Mudanças Rodando!');
});

api.get('/servico', TipoServicoController.listar);
api.get('/servico/:id', TipoServicoController.selecionar);
api.post('/servico', TipoServicoController.inserir);
api.put('/servico/:id', TipoServicoController.alterar);
api.delete('/servico/:id', TipoServicoController.excluir);

api.get('/pedido', PedidoController.listar);
api.get('/pedido/:id', PedidoController.selecionar);
api.post('/pedido', PedidoController.inserir);
api.put('/pedido/:id', PedidoController.alterar);
api.delete('/pedido/:id', PedidoController.excluir);

api.listen(3000, () => {
    console.log(`Servidor rodando em http://localhost:${3000}`);
});