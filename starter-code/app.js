const customer = {
  name: "Fatima",
  address: { city: "Manama" }
}

const product = {
  name: "Keyboard",
  price: 15
}

const greet = (name) => {
  console.log(`Hello, ${name}!`)
}

console.log("--- Check 1 ---")
console.log(customer.Name)

console.log("--- Check 2 ---")
console.log(customer.city)

console.log("--- Check 3 ---")
greet(customer)

console.log("--- Check 4 ---")
console.log(customer.price)

console.log("--- Check 5 ---")
const runFunction = (callback) => {
  callback
}

runFunction(() => {
  console.log("Callback executed!")
})

console.log("--- Check 6 ---")
const showMessage = () => {
  console.log("Message received!")
}

runFunction(showMessage())

console.log("--- Check 7 ---")
const req = {
  params: { itemNumber: "123" }
}
console.log(req.itemNumber)
