array = ["", "Moderately", "Brains", "Pizza","Longer", "Longest", "Short"];

const sortByLength = array => array.sort((a,b) => a.length - b.length)
console.log(sortByLength(array));
