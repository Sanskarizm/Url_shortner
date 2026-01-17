
import ShortUrlService from "../services/shorturl.services.js";
import { catchAsync } from "../utils/catchAsync.js";
import { ValidationError } from "../utils/errorHandler.js";

// 1️⃣ Redirect Short URL
export const shortUrlRedirect = catchAsync(async (req, res) => {

    const { id } = req.params;
    if (!id) throw new ValidationError("User ID is required");

    const docs = await ShortUrlService.getRedirectedUrl(id);

    return res.status(200).redirect(docs);

});

// 2️⃣ Get All Short URLs
export const getShortUrls = catchAsync(async (req, res) => {

    const docs = await ShortUrlService.getAll()
    return res.status(200).send(docs);

});


// 3️⃣ Create a New Short URL
export const createShortUrls = catchAsync(async (req, res, next) => {
    const body = req.body || {}; 
    const { url } = body;

    if (!url) throw new ValidationError("URL is required")
    const newUrl = await ShortUrlService.createShortUrl(url);

    if (!newUrl) throw new ValidationError("Facing problem in generating ID.")

    return res.status(200).send(newUrl);

});

