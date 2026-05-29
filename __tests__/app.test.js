const request = require('supertest');
const app = require('../index');

describe('Express App', () => {
  test('GET / should return correct message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('yarn OK');
  });
});