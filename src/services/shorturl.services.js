// src/services/shorturl.service.js
import { nanoid } from "nanoid";
import { findShortUrlByCodeFromDao, getAllUrlsFromDao, getUrlShortnerFromDao, saveShortUrlWithOutUserDao  } from "../DAO/shorturl.dao.js";
import { ConflictError, ValidationError } from "../utils/errorHandler.js";

class ShortUrlService {
  // ✅ Create a short URL (business rule)
  async createShortUrl(fullUrl) {
    if (!fullUrl) throw new ValidationError("Full URL is required");

    // Add https:// if missing (business rule)
    const normalizedUrl = fullUrl.startsWith("http")
      ? fullUrl
      : `https://${fullUrl}`;


    const shortCode = nanoid(6);
    // const shortCode = "GTbh4g"; // Already exist id

    const existingShortCode = await findShortUrlByCodeFromDao(shortCode)
  
    if(existingShortCode) throw new ConflictError("shortCode ID already exist")
   
    const doc = await saveShortUrlWithOutUserDao(shortCode,normalizedUrl);
    return doc;
  }

  // ✅ Redirect logic (business + data)
  async getRedirectedUrl(code) {
    const doc = await getUrlShortnerFromDao(code);
    if (!doc) throw new Error("Short URL not found");
    return doc.full_url;
  }

  // ✅ Fetch all URLs
  async getAll() {
    const urls = await getAllUrlsFromDao();
    if (!urls.length) throw new Error("No URLs found");
    return urls;
  }

  // ✅ Fetch url by code

  async getShortCode(id){
    const shortUrl = await findShortUrlByCodeFromDao(id)
    return shortUrl
  }
}

export default new ShortUrlService();
