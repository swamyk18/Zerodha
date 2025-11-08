// function wait()
// {
//     console.log("Executed");
// }
// setTimeout(wait,3000);
// setTimeoutPromisified(3000).then(wait);
// function promisicall(resolve)
// {
//     setTimeout(resolve,3000);
//     console.log(resolve);
// }
// function main()
// {
//     console.log("Hello swamy");
// }
//  promisicall(main);


// function settime1(resolve)
// {
//     setTimeout(resolve,5000);
// }

// function setTimeoutPromisified()
// {
//     let ans= new Promise(settime1);
//   return ans;
// }
// function main()
// {
//     console.log("HEllo");
// }
// setTimeoutPromisified().then(main);
const fs=Require("fs");
console.log(fs.readFile("h1txt"));