import request from "supertest";
import app from "../src/app.js";
import { resetDb, closeDb, pool } from "./helpers/db.js";

const user = {
  name: "Jenish Shrestha",
  email: "ilovemomo@gmail.com",
  password: "Momohuhu123",
};

beforeEach(resetDb);
afterAll(closeDb);

const register = (body = user) =>
  request(app).post("/api/auth/register").send(body);

describe("POST /api/auth/register", () => {
  test("creates a student and never returns the password", async () => {
    const res = await register();
    expect(res.status).toBe(201);
    expect(res.body.user).toMathObject({
      name: "Jenish Shrestha",
      email: "ilovemomo@gmail.com",
      role: "Student",
    });
    expect(res.body.user).not.toHaveProperty("password");
    expect(res.body.user).not.toHaveProperty("password_hash");
  });
  //hamile store gareko password bcrypt hash ma xa ki xaina
  test("stores a bcrypt hash password", async () => {
    await register();
    const { rows } = await pool.query(
      "SELECT password_hash FROM users WHERE email = $1",
      [user.email],
    );
    expect(rows[0].password_hash).not.toBe(user.password);
    expect(rows[0].password_hash).toMatch(/^\$2[aby]\$10\$/);
  });

  test("the same email in capital is a 409", async () => {
    //await gara register lai;
    //const res = await register ({spread operator use garera
    // copy banau user ko, email:"JENISH@Gmail.com"});
    //409 status expect gara
    //ani body ko message chaii "Email already registered"
    await register();
    const res = await register({ ...user, email: "JENISH@Gmail.com" });
    expect(res.status).toBe(409);
    expect(res.body.message).toBe("Email already registered");
  });
  test("ignores a role sent by the client", async () => {
    //res variable with const dec
    //res=await gara register lai({spread operator use gara for user
    //,role:"admin"});
    //k expect garne ta? role default student basxa
    // regardless of what client says
    const res = await register({ ...user, role: "admin" });
    expect(res.body.user.role).toBe("student");
  });

  test.each([
    [{}, "Name, email and password are required"],
    [{ ...user, name: "A" }, "Name must be at least 2 characters"],
    [{ ...user, email: "notanemail" }, "Email is not valid"],
    [{ ...user, password: "abc" }, "Password must be at least 8 characters"],
    [
      { ...user, password: "a".repeat(73) },
      "Password must be at most 72 characters",
    ],
  ])("rejects bad input %#: %s", async (body, message) => {
    const res = await register(body);
    expect(res.status).toBe(400);
    expect(res.body.message).toBe(message);
  });
});
