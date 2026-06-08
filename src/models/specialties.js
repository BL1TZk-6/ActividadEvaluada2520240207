import mongoose, {Schema, model} from "mongoose";

const specialtiesSchema = new Schema (
    {
        specialtyName: {type:String},
        description: {type:String},
        isAvailable: {type:Boolean}
    }
)

export default model ("Specialties", specialtiesSchema)