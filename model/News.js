import mongoose from "mongoose";

const NewsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Please provide title"]
    },
    content: {
        type: [String],
        required: [true, "Please provide content"]
    },
    category: {
        type: String,
        enum: ["uttarakhand", "india", "world", "sport", "education", "entertainment"],
    } ,
    imageURL: {
        type: String,
    },
    imageID: {
        type: String,
    },
    slug: {
        type: String,
    }
    ,
    },
    {
        timestamps : true
    }
)

export default mongoose.models.News || mongoose.model('News', NewsSchema);