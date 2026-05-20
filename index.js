// random password generator

function generatePassword(
  length,
  includeLowercase,
  includeUppercase,
  includeNumbers,
  includeSymbols,
) {
  const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
  const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numberChars = "0123456789";
  const symbolChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

  let allowedChars = "";
  let password = "";

  allowedChars += includeLowercase ? lowercaseChars : "";
  allowedChars += includeUppercase ? uppercaseChars : "";
  allowedChars += includeNumbers ? numberChars : "";
  allowedChars += includeSymbols ? symbolChars : "";

  if (length <= 0) {
    return "(Password length must be greater than 0.)";
  }
  if(allowedChars.length === 0) {
    return "(At least one character type must be included.)";
  }
  for(let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allowedChars.length);
    password += allowedChars[randomIndex];
  }

  // console.log(allowedChars)
  return password;
}

const passwordLength = 12;
const includeLowercase = true;
const includeUppercase = true;
const includeNumbers = true;
const includeSymbols = true;

const password = generatePassword(
  passwordLength,
  includeLowercase,
  includeUppercase,
  includeNumbers,
  includeSymbols,
);

console.log(`Generated Password: ${password}`);





/* 

---

### 🟢 Step 1: Function setup
```js
function generatePassword(length, includeLowercase, includeUppercase, includeNumbers, includeSymbols)
```
This function creates a password.  
It takes 5 inputs:
1. `length` → how long the password should be  
2. `includeLowercase` → true or false (use small letters?)  
3. `includeUppercase` → true or false (use big letters?)  
4. `includeNumbers` → true or false (use numbers?)  
5. `includeSymbols` → true or false (use symbols?)

---

### 🟢 Step 2: Define character sets
```js
const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
```
These are all the possible characters the password can use.

---

### 🟢 Step 3: Prepare empty strings
```js
let allowedChars = "";
let password = "";
```
- `allowedChars` → will hold all characters we’re allowed to use.  
- `password` → will store the final random password.

---

### 🟢 Step 4: Add allowed characters
```js
allowedChars += includeLowercase ? lowercaseChars : "";
allowedChars += includeUppercase ? uppercaseChars : "";
allowedChars += includeNumbers ? numberChars : "";
allowedChars += includeSymbols ? symbolChars : "";
```
This means:
- If `includeLowercase` is true → add lowercase letters.  
- If false → skip them.  
Same for uppercase, numbers, and symbols.

So `allowedChars` becomes a big string of all allowed characters.

---

### 🟢 Step 5: Check for errors
```js
if (length <= 0) {
  return "(Password length must be greater than 0.)";
}
if (allowedChars.length === 0) {
  return "(At least one character type must be included.)";
}
```
- If password length is 0 → show an error.  
- If no character types are selected → show another error.

---

### 🟢 Step 6: Build the password
```js
for (let i = 0; i < length; i++) {
  const randomIndex = Math.floor(Math.random() * allowedChars.length);
  password += allowedChars[randomIndex];
}
```
- This loop runs as many times as the password length.  
- Each time, it picks a random character from `allowedChars`.  
- Adds it to `password`.

---

### 🟢 Step 7: Return the result
```js
return password;
```
Now the function gives back the generated password.

---

### 🟢 Step 8: Example use
```js
const passwordLength = 12;
const includeLowercase = true;
const includeUppercase = true;
const includeNumbers = true;
const includeSymbols = true;
```
All options are true → so the password will include **letters, numbers, and symbols**.

---

### 🟢 Step 9: Generate and show
```js
const password = generatePassword(passwordLength, includeLowercase, includeUppercase, includeNumbers, includeSymbols);
console.log(`Generated Password: ${password}`);
```
This prints something like:
```
Generated Password: aB3@zT9!mQ2&
```

---

✅ **In short:**  
This code randomly picks characters from the sets you choose and builds a password of the length you want.

---

*/