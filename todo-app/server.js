const fastify = require('fastify')({ logger: true });
const { v4: uuidv4 } = require('uuid');
const path = require('path');

fastify.register(require('@fastify/view'), {
  engine: { pug: require('pug') },
  root: path.join(__dirname, 'views'),
});

fastify.register(require('@fastify/static'), {
  root: path.join(__dirname, 'views'),
  prefix: '/static/',
});

let items = [
  { id: uuidv4(), name: 'Item1' },
  { id: uuidv4(), name: 'Item2' },
];

fastify.get('/', async (request, reply) => {
  return reply.view('index.pug', { items });
});

fastify.get('/items', async (request, reply) => {
  reply.code(200).send(items);
});

fastify.post('/items', async (request, reply) => {
  const newItem = request.body;
  newItem.id = uuidv4();
  items.push(newItem);
  reply.code(201).send(newItem);
});

fastify.delete('/items/:id', async (request, reply) => {
  const id = request.params.id;
  const index = items.findIndex(item => item.id === id);
  if (index === -1) return reply.code(404).send({ message: 'Item not found' });
  items.splice(index, 1);
  reply.code(204).send();
});

fastify.put('/items/:id', async (request, reply) => {
  const id = request.params.id;
  const newData = request.body;
  const index = items.findIndex(item => item.id === id);
  if (index === -1) return reply.code(404).send({ message: 'Item not found' });
  items[index] = { ...items[index], ...newData, id };
  reply.code(200).send({ message: 'OK' });
});

fastify.listen(3000, err => {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
  console.log('Server started on http://localhost:3000');
});