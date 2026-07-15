const { Router } = require("express");
const usersController = require("../controllers/usersController");
const router = Router();

router.get("/", usersController.getAllMessages);
router.get("/new", (req, res) => {
  res.render("form");
});
router.post("/new", usersController.createMessage);

module.exports = router;
