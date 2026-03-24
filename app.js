const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

let randomNumber = Math.floor(Math.random() * 10) + 1;

app.get("/", (req, res) => {
  res.send(`
    <h1>🎮 Guess Number Game</h1>
    <form method="POST" action="/guess">
      <input name="number" placeholder="Nhập số 1-10"/>
      <button>Đoán</button>
    </form>
  `);
});

app.post("/guess", (req, res) => {
  const guess = parseInt(req.body.number);

  if (guess === randomNumber) {
    randomNumber = Math.floor(Math.random() * 10) + 1;
    res.send("<h2>🎉 Đúng rồi!</h2><a href='/'>Chơi lại</a>");
  } else {
    res.send("<h2>❌ Sai rồi!</h2><a href='/'>Thử lại</a>");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running"));