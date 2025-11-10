// src/services/shorturl.service.js
import { nanoid } from "nanoid";
import { getAllUrlsFromDao, getUrlShortnerFromDao, saveShortUrlWithOutUserDao  } from "../DAO/shorturl.dao.js";

class ShortUrlService {
  // ✅ Create a short URL (business rule)
  async createShortUrl(fullUrl) {
    if (!fullUrl) throw new Error("Full URL is required");

    // Add https:// if missing (business rule)
    const normalizedUrl = fullUrl.startsWith("http")
      ? fullUrl
      : `https://${fullUrl}`;


    const shortCode = nanoid(6);

   
    const doc = await saveShortUrlWithOutUserDao(shortCode,normalizedUrl);
    return doc;
  }

  // ✅ Redirect logic (business + data)
  async getRedirectedUrl(code) {
    const doc = await getUrlShortnerFromDao(code);
    if (!doc) throw new Error("Short URL not found");
    console.log(doc);
    return doc.full_url;
  }

  // ✅ Fetch all URLs
  async getAll() {
    const urls = await getAllUrlsFromDao();
    if (!urls.length) throw new Error("No URLs found");
    return urls;
  }
}

export default new ShortUrlService();
