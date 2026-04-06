const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");

const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} = require("../controllers/record.controller");

// Viewer + Analyst + Admin → can read
router.get("/", auth, role("viewer", "analyst", "admin"), getRecords);

// Only Admin → create/update/delete
router.post("/", auth, role("admin"), createRecord);
router.put("/:id", auth, role("admin"), updateRecord);
router.delete("/:id", auth, role("admin"), deleteRecord);

module.exports = router;
