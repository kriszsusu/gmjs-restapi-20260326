const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

let users = [
  { id: 1, name: "Geralt" },
  { id: 2, name: "Ciri" },
];

//lowk gyorsabb betolteni az elozo feladatbol a fajlt
const fs = require("fs");
const data = fs.readFileSync("witcherek.txt", "utf-8");
let characters = data
  .split("\n")
  .map((line, index) => {
    line = line.trim();
    if (index === 0) return null;
    const [name, school, powerLevel, mutationLevel, successfulMonsterHunts] = line
      .split(";")
      .map((part) => part.trim());
    return {
      id: index,
      name,
      school,
      powerLevel: parseInt(powerLevel) || 0,
      mutationLevel,
      successfulMonsterHunts: parseInt(successfulMonsterHunts) || 0,
      type: "witcher",
    };
  })
  .filter((line) => line !== null);

app.get("/", (req, res) => {
  res.send("hai:3");
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users", (req, res) => {
  const newUser = req.body;
  users.push(newUser);
  res.status(201).json(newUser);
});

app.delete("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  users = users.filter((user) => user.id !== userId);
  res.json({ message: "Törölve" });
});

//feladat1
app.get("/characters", (req, res) => {
  res.json(characters);
});

//feladat2
app.post("/characters", (req, res) => {
  const newCharacter = req.body;
  characters.push(newCharacter);
  res.status(201).json(newCharacter);
});

//feladat3
app.delete("/characters/:id", (req, res) => {
  const characterId = parseInt(req.params.id);
  if (!characters.some((character) => character.id === characterId)) {
    return res.status(404).json({ message: "Nincs ilyen karakter" });
  }
  characters = characters.filter((character) => character.id !== characterId);
  res.json({ message: "Törölve" });
});

//feladat4
app.put("/characters/:id", (req, res) => {
  const characterId = parseInt(req.params.id);
  const updatedCharacter = req.body;
  characters = characters.map((character) => {
    if (character.id === characterId) {
      return { ...character, ...updatedCharacter };
    }
    return character;
  });
  res.json({ message: "Frissítve" });
});

//feladat5
app.get("/characters/:id", (req, res) => {
  const characterId = parseInt(req.params.id);
  const character = characters.find(
    (character) => character.id === characterId,
  );
  if (character) {
    res.json(character);
  } else {
    //feladat6
    res.status(404).json({ message: "Nincs ilyen karakter" });
  }
});

//feladat7,feladat8 kesz :3

app.listen(port, () => {
  console.log("lol");
});
