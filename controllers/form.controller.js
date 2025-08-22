const formService = require('../services/form.service')

exports.postData= (req,res) => {
    const data = req.body
    try {
        formService.pushData(data)
        res.send("data suceessfully added")
    
    } catch (error) {
        res.status(400).send(error.message)
    }
}

exports.getData= (req,res) => {
    try {
        const form = formService.getAllForms()
        res.send(form)
    } catch (error) {
        res.status(500).send("unable to fetch data")
    }
}

exports.deleteData = (req,res)=>{
    const {name}=req.params
    try {
        const deleteItem = formService.deleteItem(name)
        res.status(200).json({
            message:"items deleted successfully"
        })
    } catch (error) {
        res.status(400).send(error.message)
    }
}