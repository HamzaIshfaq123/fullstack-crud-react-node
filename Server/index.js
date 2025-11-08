const express = require("express")

const app = express()

const mysql = require("mysql2")

const bodyParser = require("body-parser");

const cors = require("cors")

app.use(
    cors({
        origin: ['http://localhost:5173'],
    })
)

app.use(express.json()); // ✅ to parse JSON body

app.get("/api/hello", (req , res) => {
    res.json({message : "This is a message from the Backend"})
})

// 1️⃣ Connect to MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',         // your MySQL username
  password: '',         // your MySQL password
  database: 'ecommerce'
});

// 2️⃣ Check the connection
db.connect((err) => {
  if (err) {
    console.log('Database connection failed:', err);
  } else {
    console.log('Connected to MySQL successfully!');
  }
});

// READ (Get all users)
app.get("/users", (req, res) => {
  const sql = "SELECT * FROM users";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching users:", err);
      res.status(500).json({ error: "Database error" });
    } else {
    //   res.json(results);
     res.json({ users: results }); // <-- render users.ejs
    }
  });
});

// 3️⃣ Create (INSERT)
// POST - insert user then redirect back to /users
app.post('/users', (req, res) => {
  const { name, password, verification_code } = req.body;

  if (!name || !password) {
    // Store an error message in session or redirect with query params (simpler)
    return res.redirect('/users?error=Name and password are required.');
  }

  const sql = 'INSERT INTO users (name, password, verification_code) VALUES (?, ?, ?)';
  db.query(sql, [name, password, verification_code], (err, result) => {
    if (err) {
      console.error('Error inserting user:', err);
      return res.redirect('/users?error=Database+error');
    }

    // Redirect back with a success message
    res.redirect('/users');
  });
});

// Route to create a user
app.post("/create-user", (req, res) => {
  const { name, password, verification_code } = req.body;

  const sql =
    "INSERT INTO users (name, password, verification_code) VALUES (?, ?, ?)";
  db.query(sql, [name, password, verification_code], (err, result) => {
    if (err) {
      console.error("Error inserting user:", err);
      return res.status(500).json({ message: "Error creating user" });
    }

    res.json({
      message: "User created successfully",
      userId: result.insertId,
    });
  });
});
// to delete user
app.post("/delete-user/:id", (req , res) => {
    const userId = req.params.id;

    const q  = "DELETE FROM users WHERE id = ?"
    db.query(q, [userId], (err, result) => {
    if (err) {
      console.error("Error deleting user:", err);
      return res.status(500).json({ message: "Database error" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User deleted successfully" });
  });
})

// to update user
app.post("/update-user/:id", (req , res) => {
    const userId = req.params.id;
  const { name, password, verification_code } = req.body;

  const q = "UPDATE users SET name = ?, password = ?, verification_code = ? WHERE id = ?";
  const values = [name, password, verification_code, userId];

  db.query(q, values, (err, result) => {
    if (err) {
      console.error("Error updating user:", err);
      return res.status(500).json({ message: "Database error" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User updated successfully" });
  });
})

app.listen(8000, () => {
    console.log("Server Started")
})

console.log("Hello, World!")