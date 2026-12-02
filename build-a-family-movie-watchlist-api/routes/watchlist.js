import express from "express";
import {
  getWatchlist,
  addMovie,
  updateMovie,
  deleteMovie,
} from "../utils/db.js";
import { authenticate } from "../middleware/authenticate.js";
import { authorizeModification } from "../middleware/authorize.js";

const router = express.Router();

router.use(authenticate);

router.get("/:userId", (req, res) => {
  const watchlist = getWatchlist(parseInt(req.params.userId));
  if (!watchlist) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json(watchlist);
});

router.post("/:userId/movies", authorizeModification, (req, res) => {
  const { title, genre } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }
  const movie = addMovie(parseInt(req.params.userId), { title, genre });
  if (!movie) {
    return res.status(404).json({ error: "User not found" });
  }
  res.status(201).json(movie);
});

router.put("/:userId/movies/:movieId", authorizeModification, (req, res) => {
  const updated = updateMovie(
    parseInt(req.params.userId),
    parseInt(req.params.movieId),
    req.body
  );
  if (!updated) {
    return res.status(404).json({ error: "Movie or user not found" });
  }
  res.json(updated);
});

router.delete("/:userId/movies/:movieId", authorizeModification, (req, res) => {
  const success = deleteMovie(
    parseInt(req.params.userId),
    parseInt(req.params.movieId)
  );
  if (!success) {
    return res.status(404).json({ error: "Movie or user not found" });
  }
  res.json({ message: "Movie deleted successfully" });
});

export default router;
