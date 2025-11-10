import { Router } from "express"
import { shortUrlRedirect, getShortUrls, createShortUrls } from "../controllers/shorturl.controller.js";

const router = Router();

// GET redirect
router.get("/:id", shortUrlRedirect)

// // GET LIST
router.get("/", getShortUrls)

// POST create short URL
router.post("/create", createShortUrls)


export default router;
