import { Schema } from "mongoose";
import { defaultValidation } from "../mogooseValidators.js";

export const Address = new Schema({
    street: defaultValidation,
    houseNumber: { type: Number, required: true, minLength: 1 },
    city: defaultValidation,
    state:
    {
        ...defaultValidation, minLength: 0, required: false
    },
    country: defaultValidation,
    zip: { type: Number, minLength: 4, default: 0 }

})