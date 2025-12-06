import supertest from 'supertest';
import app from '../server';

const request = supertest(app);

describe('User Endpoint Test', () => {
  it('should create user endpoint', async () => {
    const response = await request.post('/users').send({
      first_name: 'api',
      last_name: 'test',
      password: '12345'
    });

    expect(response.status).toBe(200);
    expect(response.body.user).toBeDefined();
  });
});
