function square(number) {
  return number * number;
}

function isDivisibleByThree(number) {
  return number % 3 === 0;
}

function getRemainder(a, b) {
  return a % b;
}

function celsiusToFahrenheit(celsius) {
  return celsius * 9 / 5 + 32;
}

function getMaxOfThree(a, b, c) {
  let max = a;

  if (b > max) {
    max = b;
  }

  if (c > max) {
    max = c;
  }

  return max;
}

function toUpperCaseText(text) {
  return text.toUpperCase();
}

function removeSpaces(text) {
  return text.replace(/\s+/g, "");
}

function replaceAToO(text) {
  return text.replace(/a/g, "o");
}

function countSymbols(text) {
  let count = 0;

  for (const symbol of text) {
    count++;
  }

  return count;
}

function containsSubstring(text, substring) {
  return text.includes(substring);
}

function sumEvenNumbers(array) {
  let sum = 0;

  for (const number of array) {
    if (number % 2 === 0) {
      sum += number;
    }
  }

  return sum;
}

function countGreaterThan(array, limit) {
  let count = 0;

  for (const number of array) {
    if (number > limit) {
      count++;
    }
  }

  return count;
}

function removeFirstElement(array) {
  array.shift();
  return array;
}

function addToStart(array, element) {
  array.unshift(element);
  return array;
}

function findMax(array) {
  let max = array[0];

  for (const number of array) {
    if (number > max) {
      max = number;
    }
  }

  return max;
}

function findMin(array) {
  let min = array[0];

  for (const number of array) {
    if (number < min) {
      min = number;
    }
  }

  return min;
}

function reverseArray(array) {
  const reversed = [];

  for (let i = array.length - 1; i >= 0; i--) {
    reversed.push(array[i]);
  }

  return reversed;
}

function sumEvenIndexes(array) {
  let sum = 0;

  for (let i = 0; i < array.length; i += 2) {
    sum += array[i];
  }

  return sum;
}

function copyArray(array) {
  const copy = [];

  for (const element of array) {
    copy.push(element);
  }

  return copy;
}

function hasElement(array, element) {
  return array.includes(element);
}

const user = {
  name: "Анна",
  age: 20
};

function getObjectKeys(object) {
  return Object.keys(object);
}

function getObjectValues(object) {
  return Object.values(object);
}

function addProperty(object, key, value) {
  object[key] = value;
  return object;
}

function removeProperty(object, key) {
  delete object[key];
  return object;
}

const text = document.getElementById("text");
const colorButton = document.getElementById("colorButton");
const hideBlock = document.getElementById("hideBlock");
const hideButton = document.getElementById("hideButton");
const valueInput = document.getElementById("valueInput");
const showValueButton = document.getElementById("showValueButton");
const valueResult = document.getElementById("valueResult");
const listInput = document.getElementById("listInput");
const addItemButton = document.getElementById("addItemButton");
const list = document.getElementById("list");

colorButton.addEventListener("click", function () {
  text.style.color = text.style.color === "tomato" ? "black" : "tomato";
});

hideButton.addEventListener("click", function () {
  hideBlock.style.display = "none";
});

showValueButton.addEventListener("click", function () {
  valueResult.textContent = valueInput.value;
});

addItemButton.addEventListener("click", function () {
  const itemText = listInput.value.trim();

  if (itemText === "") {
    return;
  }

  const li = document.createElement("li");
  li.textContent = itemText;
  list.appendChild(li);
  listInput.value = "";
});

console.log("1. Квадрат числа:", square(6));
console.log("2. Делится ли число на 3:", isDivisibleByThree(9));
console.log("3. Остаток от деления:", getRemainder(10, 3));
console.log("4. Цельсий в Фаренгейт:", celsiusToFahrenheit(25));
console.log("5. Наибольшее из трех чисел:", getMaxOfThree(4, 9, 2));

console.log("6. Верхний регистр:", toUpperCaseText("javascript"));
console.log("7. Строка без пробелов:", removeSpaces("j a v a s c r i p t"));
console.log("8. Замена a на o:", replaceAToO("banana"));
console.log("9. Количество символов:", countSymbols("Пример"));
console.log("10. Содержит ли строка подстроку:", containsSubstring("Практическая работа", "работа"));

const numbers = [4, 7, 2, 9, 8, 1];

console.log("11. Сумма четных чисел:", sumEvenNumbers(numbers));
console.log("12. Количество элементов больше числа:", countGreaterThan(numbers, 5));
console.log("13. Удаление первого элемента:", removeFirstElement(copyArray(numbers)));
console.log("14. Добавление элемента в начало:", addToStart(copyArray(numbers), 10));
console.log("15. Максимальное значение:", findMax(numbers));
console.log("16. Минимальное значение:", findMin(numbers));
console.log("17. Разворот массива:", reverseArray(numbers));
console.log("18. Сумма элементов на четных индексах:", sumEvenIndexes(numbers));
console.log("19. Копия массива:", copyArray(numbers));
console.log("20. Есть ли элемент в массиве:", hasElement(numbers, 9));

console.log("21. Объект пользователя:", user);
console.log("22. Ключи объекта:", getObjectKeys(user));
console.log("23. Значения объекта:", getObjectValues(user));
console.log("24. Добавление свойства:", addProperty({ name: "Анна", age: 20 }, "city", "Алматы"));
console.log("25. Удаление свойства:", removeProperty({ name: "Анна", age: 20, city: "Алматы" }, "city"));
