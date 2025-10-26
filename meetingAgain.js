const friend = "BRUTUS"
const shiftValue = 3;

const alphabet = "abcdefghijklmnopqrstuvwxyz";

let encryptedName = "";

// Loop through each letter in "BRUTUS"
for (let i = 0; i < friend.length; i++) {
  let char = friend[i];
  
  // Convert to char code, shift, and wrap around if needed
  let code = friend.charCodeAt(i);
  let shiftedCode = ((code - 65 + shiftValue) % 26) + 65; // 'A' = 65
  encryptedName += String.fromCharCode(shiftedCode);
}

// ## Question 1 🤔
// What advantage does using a loop provide over manually encrypting each letter?
// A: Using a loop saves time and makes the code shorter. It encrypts every letter automatically instead of me doing each one by hand. It also works for any word, not just one name.

// ## Question 2 🤔
// Explain the role of `% alphabet.length` in our loop. How does it aid in the encryption process?
// A: The % alphabet.length makes the letters wrap around. So if the code goes past “Z,” it starts back at “A.” It keeps everything inside the alphabet range.

console.log(encryptedName);