// User-defined function
function calculateProductTotal(quantity, price) {

    return quantity * price;

}

// Main function
function calculateBill() {

    // Get quantity and price
    let q1 = Number(
        document.getElementById("q1").value
    );

    let p1 = Number(
        document.getElementById("p1").value
    );

    let q2 = Number(
        document.getElementById("q2").value
    );

    let p2 = Number(
        document.getElementById("p2").value
    );

    let q3 = Number(
        document.getElementById("q3").value
    );

    let p3 = Number(
        document.getElementById("p3").value
    );

    // Calculate individual product totals
    let total1 = calculateProductTotal(q1, p1);

    let total2 = calculateProductTotal(q2, p2);

    let total3 = calculateProductTotal(q3, p3);

    // Calculate total bill
    let total = total1 + total2 + total3;

    // Discount
    let discount = 0;

    // Apply 10% discount if total > ₹2000
    if (total > 2000) {

        discount = total * 0.10;

    }

    // Final payable amount
    let finalAmount = total - discount;

    // Display result
    document.getElementById("result").innerHTML =

        "<h3>Bill Details</h3>" +

        "Product 1: ₹" +
        total1.toFixed(2) + "<br>" +

        "Product 2: ₹" +
        total2.toFixed(2) + "<br>" +

        "Product 3: ₹" +
        total3.toFixed(2) + "<br><br>" +

        "<b>Total: ₹" +
        total.toFixed(2) +
        "</b><br>" +

        "Discount: ₹" +
        discount.toFixed(2) +
        "<br>" +

        "<b>Final Payable Amount: ₹" +
        finalAmount.toFixed(2) +
        "</b>";

}