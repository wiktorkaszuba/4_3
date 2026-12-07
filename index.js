"use strict";

const { categories, funnyJoke, lameJoke } = require("./data.js");

const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/jokebook/categories", (req, res) => {
  const result = categories;
  res.status(200).json(result);
});

app.get("/jokebook/joke/:category", (req, res) => {
  let result = {};
  switch(req.params.category) {
    case "funnyJoke":
      result = funnyJoke[Math.floor(Math.random() * funnyJoke.length)];
      break;
    case "lameJoke":
      result = lameJoke[Math.floor(Math.random() * lameJoke.length)];
      break;
    default:
    return res.status(400).json({
       error: `no jokes for category ${req.params.category}`
    });
  }
  res.status(200).json(result);
});

app.get("/jokebook/joke", (req, res) => {
  let result = {}
  try{
    const allJokes = [...funnyJoke, ...lameJoke];
    result = allJokes[Math.floor(Math.random() * allJokes.length)];
  }catch(err) {
    return res.status(500).json({
      error: "failed to get joke"
    });
  }
  res.status(200).json(result);
});

app.get("/jokebook/joke/:category/:index", (req, res) => {
  let result = {};
  switch(req.params.category) {
    case "funnyJoke":
      result = funnyJoke;
      break;
    case "lameJoke":
      result = lameJoke;
      break;
    default:
    return res.status(400).json({
       error: `no jokes for category ${req.params.category}`
    });
  }
  const index = Number(req.params.index);
  if (!Number.isInteger(index) || index < 0 || index >= result.length) {
    return res.status(400).json({
      error: `invalid index ${req.params.index}`
    });
  }
  res.status(200).json(result[index]);
});

app.post("/jokebook/joke/:category", (req, res) => {
  const data = req.body;
  if (!data || !data.joke || !data.response) {
    return res.status(400).json({
      error: "missing joke or response"
    });
  }
  switch(req.params.category) {
    case "funnyJoke":
      try{
        funnyJoke.push(data);
      }catch(err) {
        return res.status(500).json({
          error: "failed to add joke"
        });
      }
      break;
    case "lameJoke":
      try{
        lameJoke.push(data);
      }catch(err) {
        return res.status(500).json({
          error: "failed to add joke"
        });
      }
      break;
    default:
    return res.status(400).json({
       error: `no jokes for category ${req.params.category}`
    });
  }

  res.status(201).json(data);
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
