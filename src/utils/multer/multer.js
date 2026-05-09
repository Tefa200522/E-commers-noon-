import multer, { diskStorage, memoryStorage } from "multer"
import sharp from "sharp";
import { nanoid } from "nanoid"
import fs from "fs/promises";


export const fileFilter = (req, file, cb) => {

    if (!file) {
        return cb(new Error("File not found"), false)
    }

   if (file.mimetype.startsWith("image/")) {
        cb(null, true)
    } else {
        cb(new Error("only images allowed"), false)
    }

}


export const uploadFile = () =>{

    const storage = multer.memoryStorage()
    return multer ({storage , fileFilter})
}

export const reSizeImageUser =(folderName = 'general')=> async (req, res, next) => {
    if (!req.file) return next()
      const folder = `Uploads/${folderName}`
            await fs.access(folder).catch(async()=>{
                await fs.mkdir(folder, { recursive: true})
            })

    const filename = `${folderName}-${nanoid(10)}.jpeg`
        await sharp(req.file.buffer)
        .resize(500, 500)
        .toFormat("jpeg")
        .jpeg({ quality: 90 })
        .toFile(`${folder}/${filename}`)
    req.body.profileImage = filename
    next()
}

export const reSizeImage =(folderName = 'general')=> async (req, res, next) => {
    if (!req.file) return next()
      const folder = `Uploads/${folderName}`
            await fs.access(folder).catch(async()=>{
                await fs.mkdir(folder, { recursive: true})
            })

    const filename = `${folderName}-${nanoid(10)}.jpeg`
        await sharp(req.file.buffer)
        .resize(500, 500)
        .toFormat("jpeg")
        .jpeg({ quality: 90 })
        .toFile(`${folder}/${filename}`)
    req.body.image = filename
    next()
}
