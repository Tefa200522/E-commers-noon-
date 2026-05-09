import CryptoJS from "crypto-js"

export const encryption = (text)=>{
    return CryptoJS.AES.encrypt(text,process.env.CRYPTION_KEY).toString()
}


export const decryption = (ciphertext)=>{
    return CryptoJS.AES.decrypt(ciphertext , process.env.CRYPTION_KEY).toString(CryptoJS.enc.Utf8)
}