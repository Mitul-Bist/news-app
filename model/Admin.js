import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const AdminSchema = new mongoose.Schema({
    name : {
        type : String, 
        required : [true, "Please provide Name"]
    },
    email : {
        type : String, 
        required : [true, "Please provide email"]
    },
    username : {
        type : String,
        required : [true, "Please provide Username"],
        unique: true,
        minlength : 3,
        trim : true
    }, 
    password: {
        type: String,
        required: [true, 'Please provide password'],
        minlength: 3,
        trim : true
    }
})

AdminSchema.pre('save', async function (){
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
})

// returns a token with current schema

AdminSchema.methods.createJWT = function(){
    return jwt.sign({userID : this._id, name : this.username}, process.env.JWT_SECRET, {
        expiresIn : process.env.JWT_LIFETIME
    })
}

// compares user password with pw stored in DB

AdminSchema.methods.comparePassword = async function (candidatePassword){
    const isMatch = await bcrypt.compare(candidatePassword, this.password)
    return isMatch
}


export default mongoose.models.Admin || mongoose.model('Admin', AdminSchema);