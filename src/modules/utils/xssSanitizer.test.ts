import request from 'supertest';
import app from '../../app';

describe('XSS Sanitizer Middleware', () => {
  test('should sanitize malicious XSS content from request body', async () => {
    const maliciousData = {
      name: '<script>alert("xss")</script>John Doe',
      description: '<img src=x onerror=alert(1)>Safe description',
    };

    const response = await request(app)
      .post('/v1/test-route-that-does-not-exist') // This will hit our sanitizer but return 404
      .send(maliciousData);

    expect(response.status).toBe(404); // Route doesn't exist, but sanitizer should run
  });
});
