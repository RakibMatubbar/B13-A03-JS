// Problem-02: OTP Validation for Zapshift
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

// Problem-02: OTP Validation for Zapshift
console.log(validOtp("ph-10985"));      // true
console.log(validOtp("ph-1234"));       // false
console.log(validOtp("abc-12345"));     // false
console.log(validOtp(["ph-10985"]));    // "Invalid"
console.log(validOtp(12345678));        // "Invalid"


