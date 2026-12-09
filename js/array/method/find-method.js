let users = [
    {id: 1, name: "Pavel"},
    {id: 2, name: "Dima"},
    {id: 3, name: "vlad" }
]



let searchById = users.find(a => a.id ===2);

console.log(searchById);