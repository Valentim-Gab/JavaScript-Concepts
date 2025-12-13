let promise = new Promise((resolve, reject) => {
  let sum = 1 + 1
  if (sum != 2) {
    reject('Failed: 1 + 1 is not equal to 2')
    return
  }

  resolve('Success: 1 + 1 is equal to 2')
})

promise
  .then((message) => {
    console.log(message)
  })
  .catch((error) => {
    console.error(error)
  })
