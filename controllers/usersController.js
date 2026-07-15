const pool = require("../db/pool"); // Assuming you have a pool.js file that exports your database connection pool

async function getAllMessages(req, res) {
  const { rows } = await pool.query("SELECT * FROM messages");
  res.render("index", {
    title: "Mini Messageboard",
    messages: rows,
  });
}

async function createMessage(req, res) {
  const { authorText, messageText } = req.body;

  await pool.query(
    "INSERT INTO messages (username, text, created_at) VALUES ($1, $2, NOW())",
    [authorText, messageText],
  );

  res.redirect("/");
}

module.exports = {
  getAllMessages,
  createMessage,
};
