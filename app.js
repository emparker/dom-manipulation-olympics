const animals = ["dog","cat","mouse"]
const list = document.getElementById("list")

const listItemOne = document.createElement("li")
listItemOne.textContent = animals[0]
list.appendChild(listItemOne)

const listItemTwo = document.createElement("li")
listItemTwo.textContent = animals[1]
list.appendChild(listItemTwo)

const listItemThree = document.createElement("li")
listItemThree.textContent = animals[2]
list.appendChild(listItemThree)

