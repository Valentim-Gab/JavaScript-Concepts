const betterDeveloper = 'Valentim'

/* Callback version */

// function whoIsBetterCallback(callback, errorCallback) {
//   if (betterDeveloper != 'Valentim' && betterDeveloper != 'Gabriel') {
//     errorCallback({
//       name: 'This is wrong',
//       message: `${betterDeveloper}? Really`,
//     })
//     return
//   }

//   callback({
//     name: betterDeveloper,
//     message: `The best!!!`,
//   })
// }

// whoIsBetterCallback((result) => {
//   console.log(`${result.name}? Yeah! ${result.message}`)
// }, (error) => {
//   console.error(`${error.name} ${error.message}`)
// })

/* Promise version */

function whoIsBetterCallback() {
  return new Promise((resolve, reject) => {
    if (betterDeveloper != 'Valentim' && betterDeveloper != 'Gabriel') {
      reject({
        name: 'This is wrong',
        message: `${betterDeveloper}? Really`,
      })
      return
    }

    resolve({
      name: betterDeveloper,
      message: `The best!!!`,
    })
  })
}

whoIsBetterCallback()
  .then((result) => {
    console.log(`${result.name}? Yeah! ${result.message}`)
  })
  .catch((error) => {
    console.error(`${error.name} ${error.message}`)
  })
