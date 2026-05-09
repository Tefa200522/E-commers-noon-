import  express  from "express";
import 'dotenv/config'
import morgan from "morgan";
import connectDB from "./db/connection.js";
import categoryRoute from "./Router/categoryRouter.js"
import userRoute from "./Router/userRouter.js"
import { NotFoundUrlException } from "./utils/exceptions.js";
import  SubCategoryRouter  from "./Router/SubCategoryRouter.js";
import  brandRouter  from "./Router/brandRouter.js";
import productRouter from "./Router/productRouter.js";
import authRoute from "./Router/authRouter.js";
import reviewRouter from "./Router/reviewRouter.js"
import favouriteRouter from "./Router/favouriteRouter.js"
import addressRouter from "./Router/addressRouter.js";
import coponRouter from "./Router/coponRouter.js"
import cartRouter from "./Router/cartRoute.js"
const app = express();

const bootstrap = async (app, express) =>{

await connectDB();

app.use(express.json());


//middleware
if(process.env.NODE_ENV == 'development'){
    app.use(morgan('dev'));
    console.log(`mode: ${process.env.NODE_ENV}`);
}


//router

app.use('/categores',categoryRoute)
app.use('/brand', brandRouter)
app.use('/subCategory',SubCategoryRouter)
app.use('/product',productRouter)
app.use('/user', userRoute)
app.use('/auth',authRoute)
app.use('/review',reviewRouter)
app.use('/favourite',favouriteRouter)
app.use('/addresses',addressRouter)
app.use('/copon',coponRouter)
app.use('/cart',cartRouter)
//error
app.all("{/*s}", (req, res,next)=>{
    return next(new NotFoundUrlException())
})


app.use((err, req ,res ,next)=>{
    console.log(err.stack);
    
    res.status (err.cause || 500) .json({
        errMsg: err.message || "Internal Server Error",
        status :err.cause || 500
    })
})

const port = process.env.PORT
app.listen(port ,()=>{
    console.log(`server connection on port ${port}`);
    
})

}


export default bootstrap;