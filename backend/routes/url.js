import { Router } from "express"; 
import { generateShortUrl, getAllUrls, deleteUrl } from "../controllers/url.js";

const UrlRouter = Router();

// POST - Create shortened URL
UrlRouter.post("/shorten", generateShortUrl);

// GET - Fetch all URLs
UrlRouter.get("/", getAllUrls);

// DELETE - Delete a URL (optional enhancement)
UrlRouter.delete("/:shortUrl", deleteUrl);

export default UrlRouter;