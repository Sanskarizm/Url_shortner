import mongoose from "mongoose";

const ShortUrlSchema = new mongoose.Schema({
    full_url: {
        required: true,
        type: String,
    },
    short_url: {
        required: true,
        type: String,
        index: true,
        unique: true
    },
    clicks: {
        type: Number,
        required: true,
        default: 0
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    }

})
// ShortUrlSchema.index({ short_url: 1, user: 1 }, { unique: true })

const UrlModel = mongoose.model("ShortUrl", ShortUrlSchema)

export default UrlModel;