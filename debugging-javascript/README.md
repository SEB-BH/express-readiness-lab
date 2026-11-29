<h1>
  <span class="headline">Express Readiness Lab</span>
  <span class="subhead">Debugging JavaScript</span>
</h1>

**Learning objective:** By the end of this section, you will be able to fix common mistakes when accessing objects, calling functions and passing callbacks.

Open `starter-code/app.js`. A colleague wrote a small JavaScript program, but it contains **seven mistakes**. Your job is to fix it.

## Part 2: Fix the program

Run the file:

```bash
node app.js
```

Some mistakes produce an error. Other mistakes run without an error but print the wrong value.

Work from top to bottom. Fix one mistake, save the file, and run it again. The program may stop at the first error, so you may not see all seven mistakes at once.

| Check | What the code should do | Hint if you get stuck |
| --- | --- | --- |
| 1 | Print the customer's name | Check the property's spelling and capital letters. |
| 2 | Print the customer's city | The city is inside another object. |
| 3 | Greet the customer by name | Does the function need the whole object or just one value? |
| 4 | Print the product's price | Check which object contains the price. |
| 5 | Run the callback inside `runFunction` | Is the function being called? |
| 6 | Pass `showMessage` to `runFunction` | Are you passing the function or calling it immediately? |
| 7 | Print the item number from `req` | The item number is inside `params`. |

Do not replace the program with hard-coded `console.log()` statements. Keep the objects, functions and callback structure.

When all seven mistakes are fixed, your output should be:

```text
--- Check 1 ---
Fatima
--- Check 2 ---
Manama
--- Check 3 ---
Hello, Fatima!
--- Check 4 ---
15
--- Check 5 ---
Callback executed!
--- Check 6 ---
Message received!
--- Check 7 ---
123
```

### Before moving on

Explain to a partner the difference between `showMessage` and `showMessage()`. Why do we pass the function without parentheses in this program?
