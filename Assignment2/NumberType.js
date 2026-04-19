function Numbertype(a) {
  let value
  if (a > 0) {
    value = 'The number is positive'
  } else if (a < 0) {
    value = 'The number is negative'
  }
  if (a === 0) {
    value = 'The number is zero'
  }
  return value

  //using switch statement
  /*switch (true) {
    case a > 0:
      return 'Number is positive'
    case a < 0:
      return 'Number is Negative'
    default:
      a == 0
      return 'Number is Zero'
  }*/
}
console.log(Numbertype(-4))
console.log(Numbertype(0))
console.log(Numbertype(30))
