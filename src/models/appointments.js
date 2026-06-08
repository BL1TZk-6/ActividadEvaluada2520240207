import mongoose, {Schema, model} from "mongoose";

const appointmentsSchema = new Schema (
    {
        patiend_id: {
            type: mongoose.type.ObjectId,
            ref: "Patiens"
        },
        specialty_id:{
            type: mongoose.type.ObjectId,
            ref: "Specialties"
        },
        appointmentDate: {type:Date},
        reason: {type:String},
        status: {type:String},
        observations: {type:String}
    }
)

export default model ("Appointments", appointmentsSchema)