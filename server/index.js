import express from "express";
import jwt from "jsonwebtoken";
const SECRET_KEY = "Jayanth07";

const app = express();
app.use(express.json());

const users = [];

app.post("/signup", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  users.push({
    username: username,
    password: password,
  });
  res.json({
    messaage: "You have Signed Up",
  });
});
app.post("/sigin", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  const signupuser = users.find((u) => {
    if (u.username == username && u.password == password) {
      return true;
    } else {
      return false;
    }
  });
  if (signupuser) {
    const token = jwt.sign({ username: username }, SECRET_KEY);
    signupuser.token = token;
    res.json({
      token: token,
    });
  } else {
    res.status(403).send({
      message: "Invalid Username or Password",
    });
  }
});

app.get("/me", (req, res) => {
  const token = req.headers.token;
  const decoded = jwt.verify(token, SECRET_KEY);
  const username = decoded.username;
  let user = users.find((user) => user.username === username);
  if (user) {
    res.send({
      username: user.username,
      password: user.password,
    });
  } else {
    res.status(401).send({
      messaage: "Unauthorized",
    });
  }
});
app.listen(3000);
