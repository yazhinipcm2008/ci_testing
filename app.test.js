const request=require('supertest');
const app=require('./app');

test("Home page",async()=>{
    const response=await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe('Hello World');
});

