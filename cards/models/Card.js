import mongoose, { Schema, model } from "mongoose";
import { defaultValidation, PHONE, EMAIL, URL } from "../../helpers/mogooseValidators.js";
import { IMAGE } from "../../helpers/submodels/Image.js";
import { Address } from "../../helpers/submodels/Address.js";

const cardSchema = new Schema({
    title: defaultValidation,
    substitle: defaultValidation,
    description: {
        ...defaultValidation, maxLength: 1024,
    },
    phone: PHONE,
    email: EMAIL,
    web: String,
    url: URL,
    image: IMAGE,
    address: Address,
    bizNumber: { type: Number, minLength: 7, maxLength: 7, required: true, trim: true, uniqe: true },
    likes: [String],
    createdAt: { type: Date, default: Date.now },
    user_id: { type: String, required: true }
})

const Card = model("card", cardSchema)

export default Card