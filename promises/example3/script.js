const ul = document.getElementById('users')
const url = 'https://jsonplaceholder.typicode.com/users'

fetch(url)
  .then((res) => res.json())
  .then((data) => {
    console.log(data)

    return data.map((user) => {
      const li = document.createElement('li')
      li.innerHTML = `${user.name} (${user.username})`
      ul.appendChild(li)
    })
  })
  .catch((error) => {
    console.error('Oops!', error)
  })
