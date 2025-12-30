const axios = require("axios");
const BACKEND_URL = "https://localhost:3000";
let token = "";
describe("Authentication", () => {
  test("User is able to signup only once", async () => {
    const username = "abhishek" + Math.random();
    const password = "123123";
    const type = "admin";
    const response = await axios.post(`${BACKEND_URL}/api/v1/signup`, {
      username,
      password,
      type,
    });
    expect(response.statusCode).toBe(200);
    const updatedResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`, {
      username,
      password,
      type,
    });
    expect(updatedResponse.statusCode).toBe(400);
  });
  test("User signup request if username is empty", async () => {
    const password = 144542;
    const response = await axios.post(`${BACKEND_URL}/api/v1/signup`, {
      password,
    });
    expect(response).toBe(400);
  });
  test("Signin if username and password is correct", async () => {
    const username = "abhishek" + Math.random();
    const password = 123456;
    await axios.post(`${BACKEND_URL}/api/v1/signup`, {
      username,
      password,
    });
    const response = await axios.post(`${BACKEND_URL}/api/v1/signin`, {
      username,
      password,
    });
    token = response.token;
    expect(response.statusCode).toBe(200);
    expect(response.body.token).toBeDefined();
  });
  test("Signin fails if username and password is incorrect", async () => {
    const username = "abhishek" + Math.random();
    const password = 123456;
    await axios.post(`${BACKEND_URL}/api/v1/signup`, {
      username,
      password,
    });
    const response = await axios.post(`${BACKEND_URL}/api/v1/signup`, {
      username: "wrongUsername",
      password,
    });
    expect(response.statusCode).toBe(403);
  });
});

describe("User", () => {
  test("1", () => {});
  test("2", () => {});
  test("3", () => {});
  test("4", () => {});
});
