import { cartModel } from "../db/model/cartModel.js"
import {productModel} from "../db/model/productModel.js"
import { successHandler } from "../utils/successHandler.js"
import { coponModel } from "../db/model/coponModel.js";
export const totalCartPrice = (cart) => {
    let totalPrice = 0
    cart.cartItem.forEach(item => {
        totalPrice += item.price * item.quantity
    })
    cart.subTotal = totalPrice
    return totalPrice
}

export const addProductInCart = async (req ,res ,next)=>{
    const {productId, color} = req.body
    const product = await productModel.findById(productId)
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            })
    }
    let cart = await cartModel.findOne({user : req.user._id})
    if (!cart) {
        cart = await cartModel.create({
            user: req.user._id,
            cartItem :[{ product : productId , color ,quantity: 1, price : product.price}]
        })
    }else {

        // check if product already exists
        const matchProduct = cart.cartItem.find(
            item =>
                item.product.toString() === productId &&
                item.color === color
        )

        if (matchProduct) {
            matchProduct.quantity = (matchProduct.quantity || 0) + 1
        } else {
            cart.cartItem.push({
                product: productId,
                color,
                quantity: 1,
                price: product.price
            })
        }
        totalCartPrice(cart)
        await cart.save()
    }

    return successHandler({
        res,
        msg: "Done",
        data :cart
    })
}


export const loggedUserCart = async (req ,res ,next)=>{
    const cart = await cartModel.findOne({user : req.user._id})

    if (!cart) {
        throw new Error ('not found cart')
    }
    return successHandler ({res , msg :" Done", data : cart})
}

export const removeCartItem = async (req ,res ,next)=>{
    const {itemId} = req.params
    if (!itemId) {
        throw new Error ('not found product')
    }
    const cart = await cartModel.findOneAndUpdate({user : req.user._id},
        {
            $pull: {
                cartItem: { _id : itemId }
            }
        },
        { new: true })
        if (!cart) {
            throw new Error('cart not found')
        }
        totalCartPrice(cart)
        await cart.save()
    return successHandler ({res , data :cart})
}

export const deleteCart = async (req , res , next)=>{
    const cart = await cartModel.findOneAndDelete({user : req.user._id})
    return successHandler ({res})
}

export const updateCartItemQuantity = async (req , res, next) => {
    const { quantity } = req.body
    const { productId } = req.params
    const cart = await cartModel.findOne({
        user: req.user._id
    })
    if (!cart) {
        return res.status(404).json({
            message: "cart not found"
        })
    }
    const cartItem = cart.cartItem.find(
        item => item.product.toString() === productId
    )
    if (quantity < 1) {
        return res.status(400).json({
            message: "quantity must be greater than 0"
        })
    }
    if (!cartItem) {
        return res.status(404).json({
            message: "product not found in cart"
        })
    }
    cartItem.quantity = quantity
    cartItem.subTotal = cartItem.price * quantity
    totalCartPrice(cart)
    await cart.save()
    return successHandler({res, msg: "Done", data:cart})
}

export const coponOfAllCart = async (req, res, next) => {
    const { couponName } = req.body
    const cleanName = couponName?.trim()
    if (!cleanName) {
        return res.status(400).json({
            message: "couponName is required"
        })
    }
    const coupon = await coponModel.findOne({
        name: cleanName
    })

    if (!coupon) {
        const allCoupons = await coponModel.find()
        console.log("ALL COUPONS IN DB:", allCoupons)

        return res.status(404).json({
            message: "coupon not found in database"
        })
    }

    if (coupon.expire < new Date()) {
        return res.status(400).json({
            message: "coupon expired"
        })
    }

    const cart = await cartModel.findOne({
        user: req.user._id
    })

    if (!cart) {
        return res.status(404).json({
            message: "cart not found"
        })
    }

    if (cart.coupon?.toString() === coupon._id.toString()) {
        return res.status(400).json({
            message: "coupon already applied"
        })
    }
    cart.discount = coupon.discount

    const final = totalCartPrice(cart)

    cart.finalPrice = final - (final * cart.discount / 100)

    cart.coupon = coupon._id
    await cart.save()
    return successHandler({
        res,
        msg: "Done",
        data: cart
    })
}