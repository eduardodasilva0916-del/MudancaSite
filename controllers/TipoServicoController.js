import TipoServico from "../models/TipoServico.js";

async function listar(req, res) {
  const dados = await TipoServico.findAll();
  res.json(dados);
}

async function selecionar(req, res) {
  const id = req.params.id;
  const dados = await TipoServico.findByPk(id);
  return res.json(dados);
}

async function excluir(req, res) {
  const id = req.params.id;
  const dados = await TipoServico.destroy({ where: { id_tipo_servico: id } });
  return res.json(dados);
}

async function inserir(req, res) {
  const descricao = req.body.descricao;
  const valor_base = req.body.valor_base;
  const custo_adicional_hora = req.body.custo_adicional_hora;

  const dados = await TipoServico.create({
    descricao: descricao,
    valor_base: valor_base,
    custo_adicional_hora: custo_adicional_hora
  });
  return res.json(dados);
}

async function alterar(req, res) {
  const id = req.params.id;
  const descricao = req.body.descricao;
  const valor_base = req.body.valor_base;
  const custo_adicional_hora = req.body.custo_adicional_hora;

  const dados = await TipoServico.update(
    { descricao, valor_base, custo_adicional_hora },
    { where: { id_tipo_servico: id } }
  );
  return res.json(dados);
}

export default { listar, selecionar, excluir, inserir, alterar };