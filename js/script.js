function greet(name) {
    return `Привет, ${name}!`;
}

console.log(greet("Алексей"));
console.log(greet("Мария"));
console.log(greet("Виктор"));


console.log(name);



console.log(" ... ")
console.log("  ")



const sum = function (a, b) {
    return a + b;
};

const subtract = function (a, b) {
    return a - b;
};

const multiply = function (a, b) {
    return a * b;
};

const divide = function (a, b) {
    if (b === 0) {
        return "Деление на ноль невозможно";
    }
    return a / b;
};

console.log(sum(10, 5));
console.log(subtract(10, 5));
console.log(multiply(10, 5));
console.log(divide(10, 5));
console.log(divide(10, 0));


console.log(" ... ")
console.log("  ")



function checkAge(age) {

    if (age < 0) {
        return "Некорректный возраст";
    } else if (age < 18) {
        return "Доступ Запрещён";
    } else {
        return "Доступ Разрешён";
    }

}

console.log(checkAge(15));
console.log(checkAge(18));
console.log(checkAge(25));
console.log(checkAge(-5));


console.log(" ... ")
console.log("  ")


const calculateDiscount = function (price, discount) {

    if (discount < 0 || discount > 100) {
        return 'Некорректная скидка';

    } const discountAmount = (price * discount) / 100;
    return price - discountAmount;
};

console.log(calculateDiscount(1000, 10));
console.log(calculateDiscount(5000, 20));
console.log(calculateDiscount(2000, 50));
console.log(calculateDiscount(1000, -5));
console.log(calculateDiscount(1000, 120));



console.log(" ... ")
console.log("  ")



const grades = [5, 4, 5, 3, 4];

// function getAverage(grades) {
//     let sum = 0;

//     for (let i = 0; i < grades.length; i++) {
//         sum += grades[i];
//     }

//     return sum / grades.length;
// }


function getAverage(grades) {
    const sum = grades.reduce((acc, grade) => acc + grade, 0);

    return sum / grades.length;
}


function getStatus(average) {
    if (average >= 4.5) {
        return "Отличник";
    }
    else if (average >= 3.5) {
        return "Хорошист"

    }
    else if (average >= 3) {
        return "Удовлетворительно"
    } else {
        return "Не успевает"
    }

}

const average = getAverage(grades);
const status = getStatus(average);

console.log("Средняя оценка:", average);
console.log("Статус:", status);

