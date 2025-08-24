import express from "express";

const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.json({ message: "my name is nawaf " });
});

app.listen(8000, () => {
  console.log("");
});
