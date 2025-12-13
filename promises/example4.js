var promise = Promise.resolve(3)
var promise2 = Promise.resolve(4)
var promise3 = Promise.resolve(5)

// Executa todas as promises e só vai para o próximo then quando todas forem resolvidas */
Promise.all([promise, promise2, promise3]).then((values) => {
  console.log(values) // [3, 4, 5]
})

// Executa todas as promises e retorna a primeira que for resolvida */
Promise.race([promise, promise2, promise3]).then((value) => {
  console.log(value) // 3
})