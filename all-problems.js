//Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount) {

    // Numebr Validation :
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

//Problem-02: OTP Validation for Zapshift
function validOtp(otp) {

    // String Validation :
    if (typeof otp !== "string") {
        return "Invalid";
    }

    // OTP Validation :
    if (otp.length === 8 && otp.startsWith("ph-")) {
        return true;
    }
    else {
        return false;
    }

}

//Problem-03: BCS Final Score Calculator
function finalScore(omr) {

    // Object Validation :
    if (typeof omr !== "object" || omr === null ||Array.isArray(omr)) {
        return "Invalid";
    }

    // Object's Values Extract :
    let right = omr.right;
    let wrong = omr.wrong;
    let skip = omr.skip;

    // Total Questions Check :
    if (right + wrong + skip !== 100) {
        return "Invalid"
    }

    // Score Calculation :
    let score = right - (wrong * 0.5)

    // Return without float :
    return Math.round(score);

}

//Problem-04: Upcoming Gono Vote
function gonoVote(array) {

    // Array Validation :
    if (!Array.isArray(array)) {
        return "Invalid";
    }

    // Votes Counting :
    let haVote = 0;
    let naVote = 0;

    for (let i = 0; i < array.length; i++) {
        if (array[i] === 'ha') {
            haVote++;
        }
        else if (array[i] === 'na') {
            naVote++;
        }
    }

    // Votes Result :
    if (haVote > naVote) {
        return true;
    }
    else if (haVote === naVote) {
        return 'equal';
    }
    else {
        return false;
    }

}

//Problem-05: Text Analyzer for an AI Company
function analyzeText(str) {

    // String Validation :
    if (typeof str !== 'string' || str === '') {
        return 'Invalid';
    }

    // Separated Text :
    const words = str.split(' ');

    // Find out Longest Word :
   let longestWord = words[0];
   for (let i = 1; i < words.length; i++) {
    if (words[i].length > longestWord.length) {
        longestWord = words[i];
    }
   }

    // Words Without Space :
    const token = str.split(' ').join('').length;

    // Return with Object :
    return {longwords: longestWord, token: token};
    
}

// Problem-01: New Price for Eid Sale
console.log(newPrice(1500, 20));      // "1200.000"
console.log(newPrice(2000, 15));      // "1700.000"
console.log(newPrice(1200, 7));       // "1116.000"
console.log(newPrice("1000", 10));    // "Invalid"
console.log(newPrice(2000, 17.17));   // "1656.600"
console.log(newPrice(500, "5"));      // "Invalid"

console.log('..................................................')

// Problem-02: OTP Validation for Zapshift
console.log(validOtp("ph-10985"));      // true
console.log(validOtp("ph-1234"));       // false
console.log(validOtp("abc-12345"));     // false
console.log(validOtp(["ph-10985"]));    // "Invalid"
console.log(validOtp(12345678));        // "Invalid"

console.log('..................................................')

// Problem-03: BCS Final Score Calculator
console.log(finalScore({"right":67,"wrong":23,"skip":10}));  // 56
console.log(finalScore({"right":80,"wrong":25,"skip":0}));   // "Invalid"
console.log(finalScore({"right":50,"wrong":10,"skip":40}));  // 45
console.log(finalScore({"right":30,"wrong":30,"skip":40}));  // 15
console.log(finalScore("!@#"));                               // "Invalid"
console.log(finalScore(["Raj"]));                             // "Invalid"

console.log('..................................................')

// Problem-04: Upcoming Gono Vote
console.log(gonoVote(["ha","na","ha","na"]));  // "equal"
console.log(gonoVote(["ha","na","na"]));       // false
console.log(gonoVote(["ha","ha","ha","na"]));  // true
console.log(gonoVote("ha, na"));               // "Invalid"
console.log(gonoVote(12345));                  // "Invalid"

console.log('..................................................')

// Problem-05: Text Analyzer for an AI Company
console.log(analyzeText("I am a little honest person"));  // {"longwords":"little","token":22}
console.log(analyzeText("Hello world"));                   // {"longwords":"Hello","token":10}
console.log(analyzeText("Keep coding keep shining"));      // {"longwords":"shining","token":21}
console.log(analyzeText(12345));                           // "Invalid"
console.log(analyzeText("Programming is fun"));            // {"longwords":"Programming","token":16}
console.log(analyzeText("A quick brown fox"));             // {"longwords":"quick","token":14}
console.log(analyzeText(""));                              // "Invalid"


