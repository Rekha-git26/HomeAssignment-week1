function student(score) {
  let grade
  switch (true) {
    case score >= 90:
      grade = 'A'
      break
    case score >= 70:
      grade = 'B'
      break
    case score >= 60:
      grade = 'C'
      break
    case score >= 50:
      grade = 'D'
      break
    default:
      grade = 'Fail'
      break
  }
  return grade
}
console.log('The grade is ' + student(95))
console.log('The grade is ' + student(83))
console.log('The grade is ' + student(79))
console.log('The grade is ' + student(50))
console.log('The grade is ' + student(37))
