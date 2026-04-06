const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");

const { getUsers, updateUser } = require("../controllers/user.controller");

// admin only
router.get("/", auth, role("admin"), getUsers);
router.put("/:id", auth, role("admin"), updateUser);

module.exports = router;
