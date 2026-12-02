process.env.NODE_ENV = 'test';
const request = require('supertest');
const app = require('../src/app');
describe('health endpoints', () => {
  test.each(['/health', '/api/v1/health'])('GET %s returns a standard success response', async (url) => {
    const response = await request(app).get(url);
    expect(response.statusCode).toBe(200);
    expect(response.body).toMatchObject({ success: true, data: { status: 'ok' } });
  });
});

describe('user feature validation', () => {
  test('rejects an invalid registration before reaching the database', async () => {
    const response = await request(app).post('/api/v1/users').send({ email: 'not-an-email', password: 'short' });
    expect(response.statusCode).toBe(422);
    expect(response.body.success).toBe(false);
    expect(response.body.errors.length).toBeGreaterThan(0);
  });
});
