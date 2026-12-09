/*
Complete the solution so that it returns true if the first argument(string) passed in ends with the 2nd argument (also a string).

Examples:

Inputs: "abc", "bc"
Output: true

Inputs: "abc", "d"
Output: false
*/


const solution = (str, ending) => str.endsWith(ending)



console.log(solution('abc','bc'));
console.log(solution('abc','d'));

