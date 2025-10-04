
import mongooose from "mongoose"
import config from "../config/config.js"


function connectDB(){
    mongooose.connect(config.MONGODB_URL).then(()=>{
        console.log("db connected to server");
        
    }).catch((err)=>{
        console.log("error in db", err);
        
    })
}

export default connectDB