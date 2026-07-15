const numbers = [5,10,15,20,25];

let result = [];

let value = 15;

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] > value) {
        result.push(numbers[i]);
    }

}

console.log(result);