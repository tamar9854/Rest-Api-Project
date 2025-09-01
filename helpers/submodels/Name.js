import { Schema } from "mongoose"
import { defaultValidation } from "../mogooseValidators.js"

export const Name = new Schema({
    first: defaultValidation,
    middle: { ...defaultValidation, required: false, minLength: 0 },
    last: defaultValidation,


})