import mongoose, {Schema, model} from "mongoose";

const expedientsSchema = new Schema (
    {
        patient_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Patients"
        },
        diagnosis: {type:String},
        medications: [
            {
                medicineName: {type:String}
            }
        ],
        medicalNotes: {type:String}
    }
)

export default model ("Expedients", expedientsSchema)