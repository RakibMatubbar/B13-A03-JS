// Problem-05: Text Analyzer for an AI Company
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

// Problem-05: Text Analyzer for an AI Company
console.log(analyzeText("I am a little honest person"));  // {"longwords":"little","token":22}
console.log(analyzeText("Hello world"));                   // {"longwords":"Hello","token":10}
console.log(analyzeText("Keep coding keep shining"));      // {"longwords":"shining","token":21}
console.log(analyzeText(12345));                           // "Invalid"
console.log(analyzeText("Programming is fun"));            // {"longwords":"Programming","token":16}
console.log(analyzeText("A quick brown fox"));             // {"longwords":"quick","token":14}
console.log(analyzeText(""));                              // "Invalid"


