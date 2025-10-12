import mongoose from "mongoose";
import config from "config";


export const connect = () => {
    const db_env = config.get("DB_ENV")
    const connection_string = db_env == "local" ? process.env.LOCAL_DB : process.env.ATLAS_DB
    mongoose.connect(connection_string).then(() => {
        console.log("connected to Mongo")
    }).catch((error) => {
        console.log(error)
    })
}


