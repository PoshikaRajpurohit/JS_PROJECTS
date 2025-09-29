// Basic Calculation of Array Project


// 1 JS program to print the expected output.


    //  let mycolor=["Red","Green","White","Black"] 
    //  console.log(mycolor.join(","));
    //  console.log(mycolor.join("+"));
    //  mycolor.pop(3)
    //  console.log(mycolor.join(","));
    // console.log(mycolor.shift());
    // console.log(mycolor.join(","));
    // mycolor.push("orange")
    // console.log(mycolor.join(","));



    // EXPECTED-OUTPUT=
    // Red,Green,White,Black
    // Red+Green+White+Black
    // Red,Green,White
    // Red
    // Green,White
    // Red,Green,White,Black,orange


// // #2 JS prgrm to add get the sum of all array using loop

    // BY FOR LOOP

    //  let a=[11,22,33,44,55,66],sum=0;
    //     for(i=0;i<a.length;i++){
    //         sum+=a[i];
    //     }
    //     console.log(a);
    //     console.log("Sum using for loop=",sum);

    // BY FOR EACH LOOP

    // let sum2=0;
    // a.forEach(function(a){
    //     sum2+=a;
    // })
    // console.log("Sum using for loop=",sum2);

    // EXPECTED-OUTPUT=
    // Sum using for loop= 231
    // Sum using for forEach loop= 231

    
//  3 JS program to print max and min value 
    // function findMaxAndMin(arr){
    //     if(arr.length===0){
    //         return "Array is Empty";
    //     }
    //     let max=arr[0];
    //     let min=arr[0];
    //     for(i=1;i<arr.length;i++){
    //         if(arr[i]>max){
    //             max=arr[i]
    //         }
    //         if(arr[i]<min){
    //             min=arr[i]
    //         }
    //     }
    //     }

   
// #4 JS PROGRAM TO CONVERT ARRAY INTO ASCII VALUES
    //  function ASCII(arr) {
    //     if (!Array.isArray(arr)) {
    //         throw new Error("Input must be an array");
    //     }
    //     return arr.map(element => {
    //         if (typeof element === 'string') {
                
    //             return element.split('').map(char => char.charCodeAt(0));
    //         } else {
    //             throw new Error("Array must contain only strings");
    //         }
    //     });
     // }
    // let inputArray = ["Hello", "World", "JS"];
    // console.log(inputArray);
    
    // let asciiArray = ASCII(inputArray);
    // console.log(asciiArray);


    // EXPECTED-OUTPUT=[Array(5), Array(5), Array(2)]
    // 0 (5) [72, 101, 108, 108, 111]
    // 1(5) [87, 111, 114, 108, 100]
    // 2 (2) [74, 83]
    
    
// 5 JS program to remove negative values using filter  array function
    
    // let numbers = [-23, -20, -17, -12, -5, 0, 3, 5, 12, 19, 20];
    // let positiveNumbers = numbers.filter(num => num >= 0);
    // console.log(positiveNumbers);


    
    // Expected- Output: [0, 3, 5, 12, 19, 20]


    // 6 JS program using array map() method and return the square of array elements.


    // let numbers = [2,5,6,3,8,9];
    // let square = numbers.map(function(number) {
    // return number * number;
    // });
    // console.log(numbers);
    // console.log(square);

    // EXPECTED-OUTPUT=) [4, 25, 36, 9, 64, 81]



// 7 JS program for sorting array in ascending descending


    // let num = [23, 30, 17, 12, 5, 0, 3, 5, 12, 19, 30];
    // let myColors = ["red", "yellow", "white", "black"];
    // let ascendingNumbers = [...num].sort((a, b) => a - b);
    // let descendingNumbers = [...num].sort((a, b) => b - a);
    // let sortedColors = [...myColors].sort();
    // console.log(num);
    // console.log(myColors);
    
    // console.log("Ascending Order (Numbers):", ascendingNumbers);
    // console.log("Descending Order (Numbers):", descendingNumbers);
    // console.log("Alphabetically Sorted Colors:", sortedColors);


    // EXPECTED-OUTPUT=) ASCENDING-ORDER= [0, 3, 5, 5, 12, 12, 17, 19, 23, 30, 30]
    // DESCENDING-ORDER [30, 30, 23, 19, 17, 12, 12, 5, 5, 3, 0]
    // Alphabetically Sorted Colors ['black', 'red', 'white', 'yellow']
    


// 8 JS program which filters out any string which has less than 8 characters 


    // let words = ["python", "javascript", "go", "Java", "php", "ruby"];
    // let filter = words.filter(word => word.length >= 8);
    // console.log("Words with 8 or more characters:", filter);
    
    // EXPECTED-OUTPUT: ["javascript"]


//9 JS program to print the expected output string.


    //  let a=`airplane`
    //  console.log("A=",a.slice(2,3));
    //     let b= "oxoxoxox";
    //     console.log("B=",b.replace(/x/g,"X"))
    //  let c=`A New Java Book`
    //  console.log("C=",c.toLowerCase(),",",c.toUpperCase());

    //  EXPECTED-OUTPUT= a=r,  b=oXoXoXoX,   c=a new java book , A NEW JAVA BOOK

// 10 REVERSED -ARRAY

    // let num = [1, 2, 3, 4, 5];
    // console.log("Original array=",num);
    // let reversedNumbers = num.reverse();
    // console.log("Array after reverse",reversedNumbers);

    // EXPECTED-OUTPUT=[5, 4, 3, 2, 1]


// 11 JS PROGRAM TO CHECK VALUE IS FOUND OR NOT

    // let numbers = [10, 20, 30, 40, 50];
    // let valueToCheck = 30;
    // if (numbers.includes(valueToCheck)) {
    //   console.log(`Value ${valueToCheck} is found in the array.`);
    // } else {
    //   console.log(`Value ${valueToCheck} is not found in the array.`);
    // }

    // EXPECTED-OUTPUT=Value 30 is found in the array.

// 12 JS Program to print youn name and count the character


    // let n="Poshika";
    // console.log("NAME=",n);
    // console.log("The total number of characters=",n.length);



    // EXPECTED-OUTPUT=The total number of characters= 7



// 13 JS program to replace content


    // let input="I often take a walk with my dog in the evening.His dog follows him everywhere. I don't feed my dog in the morning.";
    // console.log("Before-Replace==>\n",input);
    // let output=input.replace(/dog/g,"cat");
    // console.log("After-Replace==>\n",output);
    
    // EXPECTED-OUTPUT
    //  I often take a walk with my cat in the evening.His cat follows him everywhere. I don't feed my cat in the morning.

// 14 JS PROGRAM TO CONVERT STRING INTO ARRAY.


    // let string="Hire the top 1%  freelance developers";
    // console.log("Before conversion=",string);
    // console.log("After conversion=",string.split(" ",4));
    
    
    //  EXPECTED-OUTPUT=['Hire','the','top','1%']

// 15 JS PROGRAM TO CONVERT ARRAY INTO STRING


    // let array=['5',32,'Daniel'];
    // console.log(array.join(","));


    // EXPECTED-OUTPUT=5,32,Daniel

    
    