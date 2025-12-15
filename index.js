// Jbelmud Text
// Given a string, return a jumbled version of that string where each word is transformed using the following constraints:

// The first and last letters of the words remain in place
// All letters between the first and last letter are sorted alphabetically.
// The input strings will contain no punctuation, and will be entirely lowercase.

// function jbelmu(text) {
// console.log(text)
//   const arr = text.split(" ")
//   console.log(arr)
//   const resultArr = arr.map((word) => {
//    x.split("")
// x.forEach((a,i) => {
//  console.log(a)
// })
//  })
//  return resultArr
// return text;
// }

function jbelmu(text) {
  const arr = text.split(' ');

  const results = arr.map((word) => {
    const chars = word.split('');
    if (chars.length <= 2) {
      return word;
    }
    let first = chars[0];
    let middle = chars.slice(1, chars.length - 1);
    let end = chars[chars.length - 1];
    console.log(first);
    console.log(middle);
    console.log(end);
    middle.sort();
    console.log(middle);
    return first + middle.join('') + end;
  });
  console.log(results.join(' '));
  return results.join(' ');
  //console.log(split)
  // take each arr
}
