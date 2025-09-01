import { model, Schema } from "mongoose";
import { Name } from "../../helpers/submodels/Name.js"
import { PHONE, EMAIL, defaultValidation } from "../../helpers/mogooseValidators.js"
import { IMAGE } from "../../helpers/submodels/Image.js";

const userSchema = new Schema({
    name: Name,
    phone: PHONE,
    email: EMAIL,
    password: { ...defaultValidation, minLength: 8, maxLength: 16 },
    image: IMAGE,

})