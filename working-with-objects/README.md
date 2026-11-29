<h1>
  <span class="headline">Express Readiness Lab</span>
  <span class="subhead">Working with Objects</span>
</h1>

**Learning objective:** By the end of this section, you will be able to access properties inside nested objects and use those values in functions.

Open `starter-code/objects.js`. Imagine you are working on an electronics store in Bahrain.

## Part 1A: Read object properties

The file contains this object:

```javascript
const product = {
  name: "Keyboard",
  price: 15,
  inStock: true,
  supplier: {
    name: "Gulf Electronics",
    city: "Manama"
  }
}
```

An object contains **properties**. Each property has a key and a value. We can use dot notation to access a property:

```javascript
console.log(product.name)
```

Some properties contain other objects. To access a property inside another object, we can use more than one dot:

```javascript
console.log(product.supplier.city)
```

Think of it as moving one level deeper each time.

### 🎓 You Do

Under the comment `Part 1A`, write four `console.log()` statements to print the following values. Access them from the `product` object. Do not type the values directly into the statements.

```text
Keyboard
15
true
Gulf Electronics
```

Run `node objects.js` to check your work.

## Part 1B: Pass an object property to a function

Look at the `greet` function and `customer` object already in the file:

```javascript
const greet = (name) => {
  console.log(`Hello, ${name}!`)
}

const customer = {
  name: "Fatima",
  city: "Manama"
}
```

The function expects a name (a string), not the entire customer object.

1. Under `Part 1B`, call `greet` and pass the customer's `name` property.
2. Run the file. You should see `Hello, Fatima!`.
3. Change the customer's name to `Sara` in the object, then run the file again. The greeting should change without changing your function call.

## Part 1C: Work with a request-like object

Later, Express will give us a request object, often stored in a parameter called `req`. Some of its properties can contain objects of their own.

For now, we will create our own practice objects. They are just ordinary JavaScript objects, not real HTTP requests.

```javascript
const itemRequest = {
  params: {
    itemNumber: "123"
  }
}
```

To access the item number, we start with `itemRequest`, access `params`, and then access `itemNumber`.

```javascript
console.log(itemRequest.params.itemNumber)
```

### 🎓 You Do

Find the three practice request objects at the bottom of `objects.js`. Under `Part 1C`:

1. Print the item number from `itemRequest.params`.
2. Print the category from `searchRequest.query`.
3. Print the city from `searchRequest.query`.
4. Print the customer name from `orderRequest.body`.
5. Print the quantity from `orderRequest.body`.

Expected output for this part:

```text
123
accessories
Manama
Noor
2
```

> 🧠 If you get `undefined`, check each level of your object. Try `console.log(searchRequest)` and then `console.log(searchRequest.query)` before accessing a property inside it. JavaScript property names are case-sensitive.
