<h1>
  <span class="headline">Express Readiness Lab</span>
  <span class="subhead">Putting It All Together</span>
</h1>

**Learning objective:** By the end of this section, you will be able to read nested request properties and call a method on a response object inside a callback.

Open `starter-code/requests.js`. We will simulate a small part of Express using plain JavaScript. There is no server running and no real HTTP request is being sent.

## Part 4A: A function that is a property of an object

The starter file contains this object:

```javascript
const response = {
  send: (message) => {
    console.log(message)
  }
}
```

A function stored as a property of an object is called a **method**. We can call this method using dot notation:

```javascript
response.send("Hello from the response!")
```

Add that line under `Part 4A` and run `node requests.js`.

## Part 4B: Pass two objects to a callback

The starter file also contains:

```javascript
const handleRequest = (request, callback) => {
  callback(request, response)
}
```

`handleRequest` receives an object and a callback. It then calls that callback with two objects: the request and the response.

The `itemRequest` object is already in the file:

```javascript
const itemRequest = {
  params: {
    itemNumber: "123"
  }
}
```

Under `Part 4B`, add this code:

```javascript
handleRequest(itemRequest, (req, res) => {
  res.send(`Item ${req.params.itemNumber}`)
})
```

Run the file. You should see `Item 123`.

Notice how `itemRequest` becomes `req`, and `response` becomes `res` inside the callback.

## Part 4C: Read query data

The starter file also contains `searchRequest`, which has a `query` object.

### 🎓 You Do

1. Call `handleRequest` and pass `searchRequest` as its first argument.
2. Pass an arrow function with two parameters, `req` and `res`, as its second argument.
3. Inside the callback, access `req.query.category` and `req.query.city`.
4. Use `res.send()` to print the following message using those values:

   ```text
Searching for accessories in Manama
   ```

## Part 4D: Read body data using a named callback

The starter file contains an `orderRequest` object with a `body` property.

### 🎓 You Do

1. Create an arrow function named `createOrder` with two parameters, `req` and `res`.
2. Inside the function, access `req.body.customerName` and `req.body.quantity`.
3. Call `res.send()` with a message that uses both values.
4. Outside the function, call `handleRequest` with `orderRequest` and `createOrder`. Pass the function by name (without parentheses).

Expected output from the complete file:

```text
Hello from the response!
Item 123
Searching for accessories in Manama
Order for Noor: 2 items
```

Change the item number, category, or customer name in the original objects. Run the file again and confirm your messages update.

## How this prepares you for Express

Here is the practice code you just used:

```javascript
handleRequest(itemRequest, (req, res) => {
  res.send(`Item ${req.params.itemNumber}`)
})
```

Here is a preview of the same pattern in Express:

```javascript
app.get('/items/:itemNumber', (req, res) => {
  res.send(`Item ${req.params.itemNumber}`)
})
```

You do not need to run the Express example yet. In our lab, we create and pass the objects ourselves. In Express, the framework calls the callback when a matching request arrives and supplies the real request and response objects.

| Property | What it will contain in Express |
| --- | --- |
| `req.params` | Named values from the URL path, such as `123` in `/items/123`. |
| `req.query` | Query values from a URL, such as `category` in `/items?category=accessories`. |
| `req.body` | Data sent in the request body, after the appropriate parsing middleware has run. |

For example, `req.body` is often used when a client submits an order or a form. It is not automatically populated for every request.

> 💡 In this lab, `res.send()` prints to the terminal. In Express, `res.send()` sends a real HTTP response to the client.

### Final readiness check

Before moving on, make sure you can explain:

- How to access a property inside a nested object.
- How to pass a function without calling it immediately.
- Where the two arguments of a callback come from.
- The difference between a property such as `req.params` and a method call such as `res.send()`.
