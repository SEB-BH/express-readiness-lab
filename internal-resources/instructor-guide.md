# Instructor Guide — Express Readiness Lab

## Teaching notes

Allow approximately 55–60 minutes. Students only need Node.js and a text editor. No network, packages, browser or server are required once the files are available.

- Parts 1 and 2: ask students to predict output before running the file. A wrong value is a bug even when no error appears.
- Part 3: demonstrate the first callback, then have students trace the argument order and complete the named callback independently.
- Part 4: emphasize that the objects are simulated. `handleRequest` is our own function, not Express. `res.send` only logs to the terminal here.
- If short on time, prioritize Parts 1C, 3B–3D and 4B–4D.
- Keep the instructor solution ZIP separate from the student repository until the lab is finished.

## Debugging discussion

The two callback bugs interact: `runFunction(showMessage())` runs `showMessage` immediately and passes its return value (`undefined`). Check 5 has a separate inline callback so its missing output reveals the first bug. Once students add `callback()`, Check 6 throws a TypeError until they pass `showMessage` without parentheses. Ask students to explain both fixes.

## Readiness check

---

---

## ❓❓🙋‍♀️ How do you access `itemNumber` inside `params` inside `req`?

➡ `req.params.itemNumber`

---

---

## ❓❓🙋‍♀️ What is the difference between `showMessage` and `showMessage()`?

➡ `showMessage` refers to the function; `showMessage()` runs the function.

---

---

## ❓❓🙋‍♀️ What is a callback function?

➡ A function passed to another function so that the receiving function can call it.

---

---

## ❓❓🙋‍♀️ If we call `callback(request, response)`, what will the two parameters in `(req, res) => {}` contain?

➡ `req` will contain the request object and `res` will contain the response object, in that order.

---

---

## ❓❓🙋‍♀️ What is `res.send()` an example of?

➡ A method call (calling a function stored on an object).

---

---

## ❓❓🙋‍♀️ In Express, where do `req` and `res` come from?

➡ Express supplies them when it calls the route handler for an incoming request.

---

---

Students are ready when they can explain these patterns, not just copy them.
