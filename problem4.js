// Problem-04: Upcoming Gono Vote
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

// Problem-04: Upcoming Gono Vote
console.log(gonoVote(["ha","na","ha","na"]));  // "equal"
console.log(gonoVote(["ha","na","na"]));       // false
console.log(gonoVote(["ha","ha","ha","na"]));  // true
console.log(gonoVote("ha, na"));               // "Invalid"
console.log(gonoVote(12345));                  // "Invalid"


