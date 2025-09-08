import { Model, model, Schema } from "mongoose";
import { Name } from "../../helpers/submodels/Name.js"
import { Address } from "../../helpers/submodels/Address.js";
import { PHONE, EMAIL, defaultValidation, } from "../../helpers/mogooseValidators.js"
import { IMAGE } from "../../helpers/submodels/Image.js";
import { Address } from "../../helpers/submodels/Address.js";

const userSchema = new Schema({
    name: Name,
    phone: PHONE,
    email: EMAIL,
    password: { ...defaultValidation, minLength: 8, maxLength: 16 },
    image: IMAGE,
    address: Address,
    isAdmin: { type: Boolean, default: false },
    isBusiness: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }


})

const User = model("user", userSchema)

export default User