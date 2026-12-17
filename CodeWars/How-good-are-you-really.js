const betterThanAverage = (classPoints, yourPoints) => {
    let totalScore = classPoints
        .reduce((acc,a) => acc + a, yourPoints)
    let averageScore = totalScore / (classPoints.length + 1)

    return yourPoints > averageScore;

}


console.log(betterThanAverage([41, 75, 72, 56, 80, 82, 81, 33], 50))
console.log(betterThanAverage([29, 55, 74, 60, 11, 30, 67, 28], 61))