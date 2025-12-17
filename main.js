// Part1:Simple CRUD Operations Using Express.js:

// 1-  Create an API that adds a new user to your users stored in a JSON file

const path = require("node:path");
const fs = require("node:fs");
const express = require("express");
const port = 3000;
const app = express();
app.use(express.json());
const FilePath = "./users.json";

app.post("/addUser", (req, res, next) => {
  const { name, age, email } = req.body;
  if (!name || !email) {
    return res.status(404).json({ message: "Name and Email are required" });
  }
  const userData = fs.readFileSync(FilePath);
  const data = JSON.parse(userData);
  const emailExist = data.users.find((user) => user.email === email);
  if (emailExist) {
    return res.status(409).json({ message: "Email already exists" });
  }
  const newUser = {
    id: Date.now(),
    name,
    email,
    age,
  };
  data.users.push(newUser);

  fs.writeFileSync(FilePath, JSON.stringify(data, null, 2));
  res.status(201).json({ message: "User added successfully", user: newUser });
});


// 2- Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params


app.patch("/addUser/:id", (req, res, next) => {
  const userId = Number(req.params.id);
  const { name, age, email } = req.body;
  const userData = fs.readFileSync(FilePath, "utf-8");
  const data = JSON.parse(userData);
  const user = data.users.find((user) => user.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User ID not found" });
  }
  if (name) user.name = name;
  if (age) user.age = age;
  if (email) user.email = email;

  fs.writeFileSync(FilePath, JSON.stringify(data, null, 2));

  res.status(200).json({ message: "User updated successfully", user });
});


// 3- Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params


app.delete("/addUser/:id", (req, res, next) => {
  const userId = req.params.id ? Number(req.params.id) : Number(req.body.id);

  if (!userId) {
    return res.status(400).json({ message: "User ID is required" });
  }

  const userData = fs.readFileSync(FilePath, "utf-8");
  const data = JSON.parse(userData);
  const userIndex = data.users.findIndex((user) => user.id === userId);
  if (userIndex === -1) {
    return res.status(404).json({ message: "User ID not found" });
  }

  const deletedUser = data.users.splice(userIndex, 1)[0];

  fs.writeFileSync(FilePath, JSON.stringify(data, null, 2));

  res
    .status(200)
    .json({ message: "User deleted successfully", user: deletedUser });
});


// 4- Create an API that gets a user by their name. The name will be provided as a query parameter


app.get("/user/getByName", (req, res, next) => {
  const { name } = req.query;
  if (!name) {
    return res
      .status(400)
      .json({ message: "Name query parameter is required" });
  }
  const userData = fs.readFileSync(FilePath, "utf-8");
  const data = JSON.parse(userData);
  const user = data.users.find(
    (user) => user.name.toLowerCase() === name.toLowerCase()
  );
  if (!user) {
    return res.status(404).json({ message: "User Name not found" });
  }
  res.status(200).json({ user });
});


// 5- Create an API that gets all users from the JSON file


app.get("/users", (req, res, next) => {
  const userData = fs.readFileSync(FilePath, "utf-8");
  const data = JSON.parse(userData);
  res.status(200).json({ users: data.users });
});


// 6- Create an API that filters users by minimum age


app.get("/users/filter", (req, res, next) => {
  const { minAge } = req.query;
  if (!minAge) {
    return res
      .status(400)
      .json({ message: "minAge query parameter is required" });
  }
  const minAgeNum = Number(minAge);
  if (isNaN(minAgeNum)) {
    return res.status(400).json({ message: "minAge must be a number" });
  }
  const userData = fs.readFileSync(FilePath, "utf-8");
  const data = JSON.parse(userData);
  const filteredUsers = data.users.filter((user) => user.age >= minAgeNum);
  res.status(200).json({ users: filteredUsers });
});


// 7- Create an API that gets User by ID


app.get("/user/:id", (req, res, next) => {
  const userId = Number(req.params.id);
  if (isNaN(userId)) {
    return res.status(400).json({ message: "Invalid User ID" });
  }

  const userData = fs.readFileSync(FilePath, "utf-8");
  const data = JSON.parse(userData);
  const user = data.users.find((user) => user.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json({ user });
});
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});


