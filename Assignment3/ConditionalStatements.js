let Browsername = 'Firefox'
function launchBrowser() {
  if (Browsername === 'chrome') {
    console.log('The launched browser is a Chrome')
  } else if (Browsername === 'Firefox') {
    console.log('The launched browser is a not Chrome')
  }
}
launchBrowser()

function runtest() {
  let testtype = 'smoke'
  switch (testtype) {
    case 'Sanity':
      console.log('Sanity testing is completed')
      break
    case 'Regression':
      console.log('Regression testing is completed')
      break
    default:
      console.log('Smoke testing is completed')
      break
  }
}
runtest()
