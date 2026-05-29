const request = require('supertest');
const app = require('../src/app');

let feiranteId, clienteId, produtoId, pedidoId;

describe('API SeuPedido - Testes de Integração', () => {

  test('POST /api/feirantes - Criar feirante', async () => {
    const res = await request(app)
      .post('/api/feirantes')
      .send({ nome: 'Feirante Teste', email: 'teste@email.com', senha: '123456', telefone: '67999999999' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    feiranteId = res.body.id;
  });

  test('GET /api/feirantes - Listar feirantes', async () => {
    const res = await request(app).get('/api/feirantes');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /api/clientes/buscar-ou-criar - Criar cliente', async () => {
    const res = await request(app)
      .post('/api/clientes/buscar-ou-criar')
      .send({ nome: 'Cliente Teste', telefone: '67988888888' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    clienteId = res.body.id;
  });

  test('POST /api/produtos - Criar produto', async () => {
    const res = await request(app)
      .post('/api/produtos')
      .send({ feirante_id: feiranteId, nome: 'Pastel de carne', descricao: 'Pastel frito na hora', preco: 12.00 });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    produtoId = res.body.id;
  });

  test('GET /api/produtos/feirante/:feirante_id - Listar produtos do feirante', async () => {
    const res = await request(app).get(`/api/produtos/feirante/${feiranteId}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /api/pedidos - Criar pedido completo', async () => {
    const res = await request(app)
      .post('/api/pedidos')
      .send({
        cliente_id: clienteId,
        feirante_id: feiranteId,
        itens: [{ produto_id: produtoId, quantidade: 2 }]
      });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.itens).toBeDefined();
    pedidoId = res.body.id;
  });

  test('PATCH /api/pedidos/:id/status - Atualizar status do pedido', async () => {
    const res = await request(app)
      .patch(`/api/pedidos/${pedidoId}/status`)
      .send({ status: 'em_preparo' });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('status', 'em_preparo');
  });

  test('DELETE /api/pedidos/:id - Excluir pedido', async () => {
    const res = await request(app).delete(`/api/pedidos/${pedidoId}`);
    expect(res.status).toBe(200);
  });

  test('DELETE /api/produtos/:id - Excluir produto', async () => {
    const res = await request(app).delete(`/api/produtos/${produtoId}`);
    expect(res.status).toBe(200);
  });

  test('DELETE /api/feirantes/:id - Excluir feirante', async () => {
    const res = await request(app).delete(`/api/feirantes/${feiranteId}`);
    expect(res.status).toBe(200);
  });

  test('GET /api/clientes - Listar clientes (sobra 1 do buscar-ou-criar)', async () => {
    const res = await request(app).get('/api/clientes');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});