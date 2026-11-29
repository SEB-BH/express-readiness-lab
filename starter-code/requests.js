const response = {
  send: (message) => {
    console.log(message)
  }
}

// Part 4A

const handleRequest = (request, callback) => {
  callback(request, response)
}

const itemRequest = {
  params: { itemNumber: "123" }
}

// Part 4B

const searchRequest = {
  query: { category: "accessories", city: "Manama" }
}

// Part 4C

const orderRequest = {
  body: { customerName: "Noor", quantity: 2 }
}

// Part 4D
