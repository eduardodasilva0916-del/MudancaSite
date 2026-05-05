import PedidoMudanca from "../models/PedidoMudanca.js";
import TipoServico from "../models/TipoServico.js";

async function listar(req, res) {
  const dados = await PedidoMudanca.findAll({ include: TipoServico });
  res.json(dados);
}

async function selecionar(req, res) {
  const id = req.params.id;
  const dados = await PedidoMudanca.findByPk(id, { include: TipoServico });
  return res.json(dados);
}
69
async function excluir(req, res) {
  const id = req.params.id;
  const dados = await PedidoMudanca.destroy({ where: { id_pedido: id } });
  return res.json(dados);
}

async function inserir(req, res) {
  const cliente = req.body.cliente;
  const data_horario_inicio = req.body.data_horario_inicio;
  const data_horario_termino = req.body.data_horario_termino;
  const id_tipo_servico = req.body.id_tipo_servico;

  // busca o tipo de servico
  const tipo = await TipoServico.findByPk(id_tipo_servico);

  if (!tipo) {
    return res.status(400).json("Tipo de serviço não encontrado");
}

  // CALCULO DA REGRA DE NEGÓCIO
  const inicio = new Date(data_horario_inicio);
  const fim = new Date(data_horario_termino);
  
  // Diferença em milissegundos convertida para horas
  const diffMilissegundos = fim - inicio;
  const horas = diffMilissegundos / (1000 * 60 * 60);

  // Valor Final = Valor Base + (Horas * Custo Adicional)
  const valor_final = parseFloat(tipo.valor_base) + (horas * parseFloat(tipo.custo_adicional_hora));

  // salva o pedido
  const dados = await PedidoMudanca.create({
    cliente: cliente,
    data_horario_inicio: data_horario_inicio,
    data_horario_termino: data_horario_termino,
    id_tipo_servico: id_tipo_servico,
    valor_final: valor_final
  });

  return res.json(dados);
}

async function alterar(req, res) {
  const id = req.params.id;
  const { cliente, data_horario_inicio, data_horario_termino, id_tipo_servico } = req.body;

  // busca o pedido atual
  const pedido = await PedidoMudanca.findByPk(id);
  if (!pedido) {
    return res.status(404).json("Pedido não encontrado!");
  }

  // busca os preços do tipo de serviço
  const idServico = id_tipo_servico || pedido.id_tipo_servico;
  const tipo = await TipoServico.findByPk(idServico);

  // RECALCULA A REGRA DE NEGÓCIO
  const inicio = new Date(data_horario_inicio || pedido.data_horario_inicio);
  const fim = new Date(data_horario_termino || pedido.data_horario_termino);
  
  const horas = (fim - inicio) / (1000 * 60 * 60);
  const valor_final = parseFloat(tipo.valor_base) + (horas * parseFloat(tipo.custo_adicional_hora));

  // atualiza
  await PedidoMudanca.update(
    {
      cliente: cliente || pedido.cliente,
      data_horario_inicio: data_horario_inicio || pedido.data_horario_inicio,
      data_horario_termino: data_horario_termino || pedido.data_horario_termino,
      id_tipo_servico: idServico,
      valor_final: valor_final
    },
    { where: { id_pedido: id } }
  );

  return res.json("Dados atualizados!");
}

export default { listar, selecionar, excluir, inserir, alterar };
