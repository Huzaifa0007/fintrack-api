const {
  getSummary,
  getCategorySummary,
  getMonthlyTrends,
} = require("../services/summary.service");

// GET SUMMARY
exports.summary = async (req, res) => {
  try {
    const data = await getSummary(req.user.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CATEGORY
exports.categorySummary = async (req, res) => {
  try {
    const data = await getCategorySummary(req.user.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// MONTHLY
exports.monthlyTrends = async (req, res) => {
  try {
    const data = await getMonthlyTrends(req.user.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
