import UrlModel from "../models/shorturl.model.js";
import { catchAsync } from "../utils/catchAsync.js";



export const saveShortUrlWithOutUserDao =  async (shortUrl, longUrl) => {

    const newUrl = new UrlModel({
        full_url: longUrl,
        short_url: shortUrl
    })


    const savedUrl = await newUrl.save();
    return savedUrl

}


export const saveShortUrlWithUserDao = async (shortUrl, longUrl, userId) => {

    const newUrl = new UrlModel({
        full_url: longUrl,
        short_url: shortUrl
    })

    if (userId) {
        newUrl.user_id = userId
    }
    const savedUrl = await newUrl.save();
    return savedUrl

}


export const getUrlShortnerFromDao = async (id) => {
    return await UrlModel.findOneAndUpdate({ short_url: id }, { $inc: { clicks: 1 } })
}


export const getAllUrlsFromDao = async (id) => {
    return await UrlModel.find();
}

export const findShortUrlByCodeFromDao = async (shortCode)=>{
    return await UrlModel.findOne({short_url:shortCode});
}