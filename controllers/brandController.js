const { brands } = require("../models/brandModel");

// CREATE BRAND
exports.createBrand = (req, res) => {
  const { brand_name, founder_name, category, monthly_revenue, website } = req.body;

  if (!brand_name || !founder_name || !category) {
    return res.status(400).json({ error: "Required fields missing" });
  }

  if (monthly_revenue < 0) {
    return res.status(400).json({ error: "Revenue must be >= 0" });
  }

  const newBrand = {
    id: brands.length + 1,
    brand_name,
    founder_name,
    category,
    monthly_revenue,
    website,
    status: "SUBMITTED",
    notes: [],
    created_at: new Date()
  };

  brands.push(newBrand);
  res.json(newBrand);
};

// GET ALL BRANDS
exports.getBrands = (req, res) => {
  let result = brands;

  if (req.query.status) {
    result = result.filter(b => b.status === req.query.status);
  }

  if (req.query.category) {
    result = result.filter(b => b.category === req.query.category);
  }

  res.json(result);
};

// GET SINGLE BRAND
exports.getBrandById = (req, res) => {
  const brand = brands.find(b => b.id == req.params.id);
  if (!brand) return res.status(404).json({ error: "Not found" });

  res.json(brand);
};

// STATUS UPDATE
exports.updateStatus = (req, res) => {
  const brand = brands.find(b => b.id == req.params.id);
  if (!brand) return res.status(404).json({ error: "Not found" });

  const nextStatus = req.body.status;

  const flow = {
    SUBMITTED: ["UNDER_REVIEW"],
    UNDER_REVIEW: ["SHORTLISTED"],
    SHORTLISTED: ["ACCEPTED", "REJECTED"],
    ACCEPTED: [],
    REJECTED: []
  };

  if (!flow[brand.status].includes(nextStatus)) {
    return res.status(400).json({ error: "Invalid status transition" });
  }

  brand.status = nextStatus;
  res.json(brand);
};

// ADD NOTE
exports.addNote = (req, res) => {
  const brand = brands.find(b => b.id == req.params.id);
  if (!brand) return res.status(404).json({ error: "Not found" });

  if (!req.body.note) {
    return res.status(400).json({ error: "Note cannot be empty" });
  }

  brand.notes.push({
    id: brand.notes.length + 1,
    note: req.body.note,
    created_at: new Date()
  });

  res.json(brand);
};

// SUMMARY
exports.getSummary = (req, res) => {
  const summary = {
    total: brands.length,
    submitted: brands.filter(b => b.status === "SUBMITTED").length,
    under_review: brands.filter(b => b.status === "UNDER_REVIEW").length,
    shortlisted: brands.filter(b => b.status === "SHORTLISTED").length,
    accepted: brands.filter(b => b.status === "ACCEPTED").length,
    rejected: brands.filter(b => b.status === "REJECTED").length
  };

  res.json(summary);
};