let str = "qweqweasdasd";

function occCounter() {
  let seen = new Set();
  let output = "";

  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    if (!seen.has(char)) {
      let count = 0;
      for (let j = 0; j < str.length; j++) {
        if (str[i] === str[j]) {
          count++;
        }
      }
      seen.add(char);
      output += char + count;
    }
  }

  console.log(output);
}
occCounter();
