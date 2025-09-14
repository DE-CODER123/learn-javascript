// function calculate(){

//     const totalAmt = document.getElementById("total-amt");
//     const principal = document.getElementById("principal");
//     const rate = document.getElementById("rate");
//     const years = document.getElementById("years");
 
//     let principalV = Number(principal.value);
//     let rateV = Number(rate.value/100);
//     let yearsV = Number(years.value);

//     if (principalV <= 0 || rateV <= 0 || yearsV <= 0) {
//         totalAmt.textContent = "Please enter positive values for principal, rate, and years.";
//         return;
//     }
    
//     const result = principalV * Math.pow((1 + rateV/1), 1 * yearsV);
//     totalAmt.textContent = result.toFixed(2).toLocaleString(undefined, { style: 'currency', currency: 'USD' }); 
// }
