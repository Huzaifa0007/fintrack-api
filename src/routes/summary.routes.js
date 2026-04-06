const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");

const {
  summary,
  categorySummary,
  monthlyTrends,
} = require("../controllers/summary.controller");

// viewer + analyst + admin can access
router.get("/", auth, role("viewer", "analyst", "admin"), summary);
router.get(
  "/category",
  auth,
  role("viewer", "analyst", "admin"),
  categorySummary,
);
router.get("/monthly", auth, role("viewer", "analyst", "admin"), monthlyTrends);

module.exports = router;
