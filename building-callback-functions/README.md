<h1>
  <span class="headline">Express Readiness Lab</span>
  <span class="subhead">Building Callback Functions</span>
</h1>

**Learning objective:** By the end of this section, you will be able to pass a callback to a function and call that callback with two arguments.

Open `starter-code/callbacks.js`. Complete the steps in order, adding code under the matching comments. Keep your code from each step.

A **callback function** is a function passed to another function so that the receiving function can call it. A callback can run immediately or later. Our examples run immediately.

## Part 3A: Pass a function as an argument

First, write a function that accepts one parameter called `callback`:

```javascript
const runFunction = (callback) => {
  callback()
}
```

Now call `runFunction` and pass an arrow function directly as its argument:

```javascript
runFunction(() => {
  console.log("Function executed!")
})
```

Run `node callbacks.js`. You should see `Function executed!`.

What happens?

1. We call `runFunction` and give it an arrow function.
2. The `callback` parameter now contains that arrow function.
3. `callback()` runs the arrow function.

## Part 3B: Pass a function by name

Instead of writing the arrow function inside the function call, create it separately:

```javascript
const showMessage = () => {
  console.log("Named function executed!")
}
```

### 🎓 You Do

Call `runFunction` again, but this time pass `showMessage` by name. Do not use parentheses after `showMessage` when passing it as an argument.

Run your file. You should now also see `Named function executed!`.

> 💡 `showMessage` refers to the function. `showMessage()` runs the function immediately.

## Part 3C: Give a callback two arguments

A callback can receive arguments, just like any other function.

1. Create a new function named `runWithValues` that accepts a parameter called `callback`.
2. Inside it, create two variables:

   ```javascript
   const name = "Noor"
   const city = "Manama"
   ```

3. Still inside `runWithValues`, call the callback and pass both variables to it:

   ```javascript
   callback(name, city)
   ```

4. Outside the function, call `runWithValues`. Pass an arrow function with two parameters, `customerName` and `customerCity`:

   ```javascript
   runWithValues((customerName, customerCity) => {
     console.log(`${customerName} lives in ${customerCity}.`)
   })
   ```

Run the file. You should see `Noor lives in Manama.` in addition to the earlier output.

> 🧠 The argument order matters. `name` goes into `customerName`, and `city` goes into `customerCity`. The parameter names do not need to match the original variable names.

## Part 3D: Write your own named callback

1. Create an arrow function named `describeCustomer` that takes two parameters: `name` and `city`.
2. Inside it, use a template literal and `console.log()` to print `Customer: Noor | City: Manama`, using the two parameter values.
3. Call `runWithValues` again, passing `describeCustomer` by name.

Run the file. The final line should be:

```text
Customer: Noor | City: Manama
```

You have now passed callbacks in two different ways and called them with two arguments. Next, we will replace the two string arguments with two objects.
