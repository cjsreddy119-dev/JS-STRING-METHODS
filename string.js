//finding length

let text = "Hello Oppty";
console.log(`Length is: ${text.length}`);



// String Concatenation
let a = "Hello";
let b = "World";
let result = a + " " + b;
console.log(result);


//Escape Characters


let str = "she said, \"JavaScript is fun!\"";
console.log(str);


//breaking long strings

let longText = "my self jayasimha reddy .\
 working in oppty.";
console.log(longText);


//substring
let substr = "I love oppty";
console.log(substr.substring(7, 12));


//To lowercase To uppercase

let msg = "Jayasimha Reddy";
console.log(msg.toUpperCase());
console.log(msg.toLowerCase());

//String search
let tex = "HELLO MR JAYA SIMHA REDDY";
console.log(tex.indexOf("SIMHA"));


//string replace
let sentence = "I am Working in oppt";
let updated = sentence.replace("oppt", "Oppty");
console.log(updated);


// trimming white space
let strg = "   Hello World   ";
console.log(strg.trim());



//access characters 

let names = "JAYASIMHA";
console.log(names[0]);  
console.log(names.charAt(3));

//string comparison
let c = "apple";
let d = "Apple";

if (c === d) {
  console.log("Equal");
} else {
  console.log("Not Equal");
}


//string as object
let sttr = new String("HELLO");
console.log(typeof sttr);   
console.log(sttr.valueOf()); 







 // STRING METHODS //

 //slice
 let texxt = "JAYASIMHAREDDY";
console.log(texxt.slice(0, -1));


// sub string
 let textt = "HELLO OPPTY";
console.log(textt.substring(3, 7));    



//substr
let word = "HELLO OPPTY";
console.log(word.substr(3, 8));

//replace

let strr = "I love cats";
console.log(strr.replace("cats", "dogs"));


//replaceAll
let sstr = "cat bat cat";
console.log(sstr.replaceAll("cat", "rat"));


//touppercase
let uppercase = "hello-OPPTY";
console.log(uppercase.toUpperCase());





// toLowerCase()

let lowercase = "HELLO-OPPTY";
console.log(lowercase.toLowerCase());

//concat
let str1 = "Hello";
let str2 = "OPPTY";
console.log(str1.concat(" ", str2));


// trim()
let trim = "   spaced text   ";
console.log(trim.trim());


// trimStart()
let trims = "   start space";
console.log(trims.trimStart());


// trimEnd()
let trime = "end space   ";
console.log(trime.trimEnd());


//padStart
let num = "5";
console.log(num.padStart(7, "0"));

//padend
let nums = "5";
console.log(nums.padEnd(3, "0"));

//charAt
let sttrr = "JavaScript";
console.log(sttrr.charAt(5));

//Split
let split = "apple,banana,grapes";
let arr = split.split(",");
console.log(arr);

//charCodeAt
let ssttr = "1";
console.log(ssttr.charCodeAt(0));