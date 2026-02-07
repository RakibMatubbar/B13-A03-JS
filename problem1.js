// Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount) {

    // Number Validation :
    if (typeof currentPrice !== "number" || typeof discount !== "number") {
        return "Invalid";
    }

    if (discount < 0 || discount > 100) {
        return "Invalid";
    }

    // Discount Amount :
    let discountAmount = (currentPrice * discount) / 100;

    // Calculate New Price :
    let finalPrice = currentPrice - discountAmount;

    // Final Price With .000
    return finalPrice.toFixed(3); 

}

// Problem-01: New Price for Eid Sale
console.log(newPrice(1500, 20));      // "1200.000"
console.log(newPrice(2000, 15));      // "1700.000"
console.log(newPrice(1200, 7));       // "1116.000"
console.log(newPrice("1000", 10));    // "Invalid"
console.log(newPrice(2000, 17.17));   // "1656.600"
console.log(newPrice(500, "5"));      // "Invalid"


