import specialtiesModel from "../models/specialties.js";

const specialtiesController = {};

specialtiesController.getSpecialties = async (req, res) => { 
    const specialties = await specialtiesModel.find();
    res.json(specialties)
};

specialtiesController.insertSpecialty = async (req, res) => {
    const {
        specialtyName,
        description,
        isAvailable
    } = req.body;

    const newSpecialty = new specialtiesModel ({
        specialtyName,
        description,
        isAvailable
    });

    await newSpecialty.save()

    res.json({message: "Specialty saved"});
}

specialtiesController.updateSpecialty = async (req, res) =>{
    const{
        specialtyName,
        description,
        isAvailable
    } = req.body
    await specialtiesModel.findByIdAndUpdate(req.params.id,{
        specialtyName,
        description,
        isAvailable
    },{
        new: true
    });
    res.json({message: "Specialty Updated"});
}

specialtiesController.deleteSpecialty = async (req, res) => {
    const SpecialtyFound = await specialtiesModel.findById(req.params.id)

    if (!SpecialtyFound){
        return res.status(404).json({message: "Specialty not found"})
    }
    await specialtiesModel.findByIdAndDelete(req.params.id)
    return res.status(200).json({message: "Specialty Deleted"})
} 


export default specialtiesController;