// GENERAL REQUIRES

const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const path = require("path");
require("dotenv").config();
const app = express();

const mockUsers = ["medic1111", "john", "brent", "lordson"];
const correctPass = "111111";

const portfolios = [
  {
    id: 1,
    title: "Finally-Seen Portfolio",
    author: "medic1111",
    url: "https://example.com/portfolio/1",
    description: "A starter portfolio for junior developers.",
    tech: ["React", "Node", "Express"],
    createdAt: "2026-03-30",
  },
  {
    id: 2,
    title: "Landing Page Demo",
    author: "john",
    url: "https://example.com/portfolio/2",
    description: "A polished landing page sample.",
    tech: ["HTML", "CSS", "JavaScript"],
    createdAt: "2026-03-28",
  },
];

const feedback = {
  1: [
    {
      id: 1,
      reviewer: "Jane Doe",
      comment: "Nice structure, consider adding more detail about your projects.",
      rating: 4,
    },
    {
      id: 2,
      reviewer: "Alex",
      comment: "The design is clean and easy to read.",
      rating: 5,
    },
  ],
  2: [
    {
      id: 3,
      reviewer: "Sam",
      comment: "Great landing page, but the mobile version needs a little polish.",
      rating: 4,
    },
  ],
};

// GENERAL MIDDLEWARES
app.use(morgan("dev"));
app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.static(path.resolve(__dirname, "../client/build")));

// AUTH ROUTES
app.post("/api/v1/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(422).json({ message: "All fields are required" });
  }

  if (!mockUsers.includes(username)) {
    return res.status(404).json({ message: "User not found" });
  }

  if (password !== correctPass) {
    return res.status(403).json({ message: "Wrong password" });
  }

  res.status(200).json({ message: "Logging user", user: { username } });
});

// DUMMY PORTFOLIO API
app.get("/api/v1/portfolios", (req, res) => {
  res.status(200).json({ data: portfolios });
});

app.get("/api/v1/portfolios/:id", (req, res) => {
  const portfolio = portfolios.find((item) => item.id === Number(req.params.id));
  if (!portfolio) {
    return res.status(404).json({ message: "Portfolio not found" });
  }
  res.status(200).json({ data: portfolio });
});

app.post("/api/v1/portfolios", (req, res) => {
  const { title, author, url, description, tech } = req.body;

  if (!title || !author || !url) {
    return res.status(422).json({ message: "Title, author, and url are required" });
  }

  const newPortfolio = {
    id: portfolios.length + 1,
    title,
    author,
    url,
    description: description || "",
    tech: Array.isArray(tech) ? tech : [],
    createdAt: new Date().toISOString().split("T")[0],
  };

  portfolios.push(newPortfolio);
  res.status(201).json({ data: newPortfolio });
});

app.get("/api/v1/portfolios/:id/feedback", (req, res) => {
  const portfolioId = Number(req.params.id);
  if (!portfolios.some((item) => item.id === portfolioId)) {
    return res.status(404).json({ message: "Portfolio not found" });
  }
  res.status(200).json({ data: feedback[portfolioId] || [] });
});

app.get("/api", (req, res) =>
  res.status(200).json({ message: "Hello from server" })
);

// UNIVERSAL ROUTE
app.get("*", (req, res) => {
  res.sendFile(path.resolve(__dirname, "../client/build", "index.html"));
});

module.exports = app;
