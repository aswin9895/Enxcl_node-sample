const { error } = require('console');
const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, '../data/formData.json');

if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([]))
}


exports.pushData = (data) => {
    const fileData = JSON.parse(fs.readFileSync(filePath, 'utf8'))
    const existingUser = fileData.some(item => item.email == data.email)
    if (existingUser) {
        throw new Error("Data already Exists")
    } else {
        fileData.push(data)
        fs.writeFileSync(filePath, JSON.stringify(fileData, null, 2))
    }
}

exports.getAllForms = () => {
    if (!fs.existsSync(filePath)) {
        return []
    }
    const fileData = JSON.parse(fs.readFileSync(filePath, 'utf8'))
    return fileData
}

exports.deleteItem = (email) => {
    if (!fs.existsSync(filePath)) {
        throw new Error("Data not Exists")
    }
    const fileData = JSON.parse(fs.readFileSync(filePath, 'utf8'))
    const findIndex = fileData.findIndex(item => item.email == email)
    if (findIndex < 0) {
        throw new Error("Item not exist")
    }
    const deleteRecord = fileData.splice(findIndex,1) //1 delete count
    fs.writeFileSync(filePath,JSON.stringify(fileData,null,2))
    return deleteRecord[0]
}