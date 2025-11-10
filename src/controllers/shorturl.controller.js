
import ShortUrlService from "../services/shorturl.services.js";
// import { getAllUrlsFromDao, getUrlShortnerFromDao } from "../dao/shorturl.dao.js";

export const shortUrlRedirect = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) return res.status(404).send({ message: "NOT FOUND"});

        const docs = await ShortUrlService.getRedirectedUrl(id);
        console.log("red",docs);
        return res.status(200).redirect(docs);
    } catch (error) {
        return res.status(500).send({
            message: "Internal server error",
            error: error.message
        });
    }
};

export const getShortUrls = async (req, res) => {
    try {
        const docs = await ShortUrlService.getAll()
        return res.status(200).send(docs);
    } catch (error) {
        return res.status(500).send({
            message: "Internal server error",
            err:error.message
        });
    }
};

export const createShortUrls = async (req, res) => {
   try {
     const {url} = req.body
    const newUrl = await ShortUrlService.createShortUrl(url);
 
    if (!newUrl) {
        return res.status(400).json({ error: "Facing problem in generating ID." });
    }

    return res.status(200).send(newUrl);
} catch (err) {
       return res.status(200).send({err:err.message});
    
   }
};
