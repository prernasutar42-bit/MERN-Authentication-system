const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
    name:{
        type: String,
        required : true,
    },
    email:{
        type: String,
        required : true,
        unique: true
    },
    password:{
        type: String,
        required : true,
    },
    verifyOtp:{
        type:string,
        default :''
    },
    verifyOtpExpireAt:{
        type:Number,
        default:0
    },
    isAccountVerified:{
        type: Boolean,
        default: false
    },
    resetotp:{
        type:string,
        default: ''
    },
    resetOtpExpireAt:{
        type:Number,
        default: 0
    },
});

const userModel = mongoose.model('users', userSchema);
module.exports = userModel;