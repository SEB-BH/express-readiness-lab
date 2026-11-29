console.log("Object practice ready!")

const product = {
  name: "Keyboard",
  price: 15,
  inStock: true,
  supplier: {
    name: "Gulf Electronics",
    city: "Manama"
  }
}

// Part 1A

const greet = (name) => {
  console.log(`Hello, ${name}!`)
}

const customer = {
  name: "Fatima",
  city: "Manama"
}

// Part 1B

const itemRequest = {
  params: { itemNumber: "123" }
}

const searchRequest = {
  query: { category: "accessories", city: "Manama" }
}

const orderRequest = {
  body: { customerName: "Noor", quantity: 2 }
}

// Part 1C
