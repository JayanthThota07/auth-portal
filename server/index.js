import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config(); 

const secret = process.env.JWT_SECRET;

const app = express();
app.use(express.json());

const users = [];

app.post("/signup", (req, res) => {
  const { username, password } = req.body;

  users.push({ username, password });
  res.json({ message: "You have Signed Up" });
});

app.post("/signin", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(403).json({ message: "Invalid Username or Password" });
  }

  const token = jwt.sign({ username }, secret);
  user.token = token;

  res.json({ token });
});

app.get("/me", (req, res) => {
  try {
    const token = req.headers.token;
    const decoded = jwt.verify(token, secret);
    const user = users.find(u => u.username === decoded.username);

    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    res.json({
      username: user.username,
      password: user.password,
    });
  } catch (e) {
    res.status(401).json({ message: "Invalid token" });
  }
});

app.listen(3000, () => console.log("Server listening on port 3000"));
