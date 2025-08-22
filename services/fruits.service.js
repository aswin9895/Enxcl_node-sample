const foodItems = [
    { name: "Apple", type: "fruit" },
    { name: "Banana", type: "fruit" },
    { name: "Carrot", type: "vegetable" },
    { name: "Broccoli", type: "vegetable" },
    { name: "Orange", type: "fruit" },
    { name: "Spinach", type: "vegetable" },
    { name: "Grapes", type: "fruit" },
    { name: "Potato", type: "vegetable" },
    { name: "Strawberry", type: "fruit" },
    { name: "Cucumber", type: "vegetable" },
    { name: "Pineapple", type: "fruit" },
    { name: "Tomato", type: "fruit" },
    { name: "Onion", type: "vegetable" },
    { name: "Watermelon", type: "fruit" },
    { name: "Lettuce", type: "vegetable" }
];

exports.getFruits = () => {
    return foodItems.filter(item => item.type == "fruit")
}