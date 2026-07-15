const numbers = [1, 2, 3, 4, 5];
let isSorted = true;

for (let i = 0; i < numbers.length - 1; i++) {
    if (numbers[i] > numbers[i + 1]) {
        isSorted = false;
        break;
    }
}
if (isSorted) {
    console.log("Sorted Array");
} else {
    console.log("Unsorted Array");
}