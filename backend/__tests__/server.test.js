const request = require('supertest');
const app = require('../server');

describe('Chat Agent API', () => {
  test('Health endpoint should return healthy status', async () => {
    const response = await request(app)
      .get('/api/health')
      .expect(200);
    
    expect(response.body.status).toBe('healthy');
  });

  test('Chat endpoint should respond to messages', async () => {
    const response = await request(app)
      .post('/api/chat')
      .send({ message: 'What tours are available for Italy?' })
      .expect(200);
    
    expect(response.body.response).toContain('Italy');
  });

  test('Test endpoint should confirm connection', async () => {
    const response = await request(app)
      .post('/api/test')
      .send({})
      .expect(200);
    
    expect(response.body.connected).toBe(true);
  });
});