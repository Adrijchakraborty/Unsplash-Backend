import mongoose from "mongoose"

const mongodbConnect = async() =>{
    try {
        await mongoose.connect(`${process.env.MONGO_URI}`)
        .then(()=>{
            console.log("Connected to mongodb");
        })
        .catch((err: any)=>{
            throw err;
        })
    } catch (error) {
        console.log(error)
    }
}
export default mongodbConnect