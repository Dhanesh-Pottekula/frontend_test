// console.log("A");

// setTimeout(() => {
//   console.log("B");
// }, 0);

// Promise.resolve().then(() => {
//   console.log("C");
// });

// console.log("D");



const asyncFunA = async () => {
  setTimeout(() => {
    console.log("A");
  }, 3000);
};
const asyncFunc = async () => {
  setTimeout(() => {
    console.log("C");
  }, 1000);
};

const asyncFunB = async (ms) => {
  await new Promise((r) => setTimeout(r, ms));
  console.log("B");
};

(async () => {
  const asyn_a = asyncFunA();
  const async_c = asyncFunc();

  await asyncFunB(2000);
  await asyn_a;
  await async_c;
})();
