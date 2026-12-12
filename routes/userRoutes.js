
import express from "express";

const userRoutes = express.Router();

let users = [
    { id: 1, name: "Alice", age: 25 },
    { id: 2, name: "Bob", age: 30 }
];

// GET: Get all users
userRoutes.get("/", (req, res) => {
    res.status(200).json(users);
});

// POST: Add a new user
userRoutes.post("/", (req, res) => {

    const { name, age } = req.body ?? {};

    if (
        typeof name !== "string" ||
        !name.trim() ||
        !Number.isInteger(age) ||
        age <= 0
    ) {
        return res.status(400).json({
            message: "Valid name and age are required"
        });
    }

    const newUser = {
        id: users.length > 0
            ? Math.max(...users.map(user => user.id)) + 1
            : 1,
        name: name.trim(),
        age: age
    };

    users.push(newUser);

    res.status(201).json({
        message: "User has been added",
        user: newUser
    });
});

export default userRoutes;
