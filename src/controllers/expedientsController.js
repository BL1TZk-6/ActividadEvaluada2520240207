import ExpedientsModel from "../models/expedients.js"

const expedientsController = {};

expedientsController.getExpedients = async (req, res) => { 
    const Expedients = await ExpedientsModel.find();
    res.json(Expedients)
};

expedientsController.insertExpedient = async (req, res) => {
    const {
        patiend_id,
        diagnosis,
        medications,
        mediacalNotes
    } = req.body;

    const newExpedient = new ExpedientsModel ({
        patiend_id,
        diagnosis,
        medications,
        mediacalNotes
    });

    await newExpedient.save()

    res.json({message: "Expedient saved"});
}

expedientsController.updateExpedient = async (req, res) =>{
    const{
        patiend_id,
        diagnosis,
        medications,
        mediacalNotes
    } = req.body
    await ExpedientsModel.findByIdAndUpdate(req.params.id,{
        patiend_id,
        diagnosis,
        medications,
        mediacalNotes
    },{
        new: true
    });
    res.json({message: "Expedient Updated"});
}

expedientsController.deleteExpedient = async (req, res) => {
    const ExpedientFound = await ExpedientsModel.findById(req.params.id)

    if (!ExpedientFound){
        return res.status(404).json({message: "Expedient not found"})
    }
    await ExpedientsModel.findByIdAndDelete(req.params.id)
    return res.status(200).json({message: "Expedient Deleted"})
} 


export default expedientsController;