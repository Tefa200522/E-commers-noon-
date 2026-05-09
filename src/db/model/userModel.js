import mongoose, { model, Schema } from "mongoose";
import { compare, hash } from "../../utils/bcrypt.js";
import { decryption, encryption } from "../../utils/crypto.js";

export const Gendar ={
    male : "male",
    female : "female"
}
Object.freeze(Gendar)

export const Role = {
    user : "user",
    admin : "admin",
    maneger: "maneger"
} 
Object.freeze(Role)


const otpSchema =new Schema({
    otp: String,
    expiredAt: Date
},{

    _id: false
})

const userSchema = new Schema({
    firstName:{
        type: String,
        required : true,
    },
    lastName:{
        type: String,
        required: true
    },
    email: {
        type: String,
        required : true,
        default :true,
        unique: true
    },
    password: {
        type: String,
        required :true,
        set(value){
            return hash(value)
        }
    },
    confirmPassword:{
        type: String
    },
    age:{
        type: Number,
        min: 16,
        max: 65
    },
    phone:{
        type: String,
        set (value) {
            return encryption(value)
        },
        get(value){
            return decryption(value)
        }
    },
    profileImage:{
        type: String
    },
    gendar:{
        type: String,
        enum : Object.values(Gendar),
        default: Gendar.male
    },
    role:{
        type :String,
        enum : Object.values(Role),
        default :Role.user
    },
    confirmed:{
        type :Boolean,
        default: false
    },
    address: [{
        alias: String,
        details: String,
        phone: String,
        city: String,
    }
],
    emailOtp:otpSchema,
    passwordOtp:otpSchema,
    changedCredentialsAt : Date
},{
    timestamps: true,
    toJSON:{
        getters: true
    },
    toObject:{
        getters: true
    },
    methods:{
        checkPassword(password){
            return compare(password , this.password)
        }
    }
})

// بحط لنك الصوره في DB
export const profileImageURLUser = (doc)=>{
 if (doc.profileImage) {
    const profileImageUrl = `${process.env.BASE_URL}/User/${doc.profileImage}`
    doc.profileImage = profileImageUrl
  }
}
// update, find
userSchema.post('init', (doc)=>{
  profileImageURLUser(doc)
})
//create
userSchema.post('save', (doc)=>{
  profileImageURLUser(doc)
})
export const UserModel = model("User",userSchema)
