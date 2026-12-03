console.log("Welcome to the Product Sorter program! Here you can find a most cheap goods in a store!"); //Greeting

let products = [
    {name: "juice", price: 150},
    {name: "banana", price: 80},
    {name: "apple", price: 120}
];

products.forEach(
    function(product, index) {
        product.price = Math.floor(Math.random() * 500) + 1;
    }
); //setting a random price for each product

products.sort(function(a, b) {
            return a.price - b.price;
        }); //sorting each product with price

products.forEach(
    function(product, index) {
        console.log("Shelf " + (index + 1) + ":", "Product: " + product.name, "Price: " + product.price) //added shelf showing
    }
) //showing result