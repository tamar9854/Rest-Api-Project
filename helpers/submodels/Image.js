import { Schema } from "mongoose";
import { defaultValidation, URL } from "../mogooseValidators.js";


export const IMAGE = new Schema({
    url: URL,
    alt: { ...defaultValidation, required: false, minLength: 0 }
})