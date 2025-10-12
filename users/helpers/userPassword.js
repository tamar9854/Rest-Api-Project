import bcrypt from "bcryptjs";


export const generatePassword = (password) => {
    const hashpass = bcrypt.hashSync(password, 12)
    return hashpass
}

export const verifyPass = (password, passwordfromDb) => {
    const verified = bcrypt.compareSync(password, passwordfromDb)
    return verified
}