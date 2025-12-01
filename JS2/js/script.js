// 1
for (let index = 5; index <= 100; index++) {
  const element = index;
  console.log(element);
}
// 2

let array1 = [1, 2, 4, -1, -3, 8, 7, 0, -5, 18, 12];
for (const element of array1) {
  if (element > 0 && element < 10) {
    console.log(element);
  }
}
// 3&4
let sum = 0;
let array2 = [1, 2, 3, 4, 5];
for (const element of array2) {
  sum = sum + element;
}
console.log(sum);
console.log(sum / array2.length);

// 5
let user = {
  firstname: "giorgi",
  lastname: "smith",
  age: 25,
  studentstatus: "active",
};
console.log(user.studentstatus);
// 6
let user2 = {
  name: "anna",
  age: 25,
  studentstatus: "active",
};
if (user2.age < 18 && user.studentstatus === "active") {
  console.log("hello user");
} else if (user2.name === "levan") {
  console.log("hello levan");
} else if (user2.age < 25 || user2.studentstatus === "active") {
  console.log("is active");
} else {
  console.log("error");
}
console.log(
  user2.age < 18 && user.studentstatus === "active"
    ? "hello user"
    : user2.name === "levan"
    ? "hello levan"
    : user2.age < 25 || user2.studentstatus === "active"
    ? "is active"
    : "error"
);

// 7
let array6 = [2, 3, 5, 10, 25, 24, 11, 100, 6, 7, 10];
for (const element of array6) {
  if (element % 2 == 0) {
    console.log(element);
  }
}

// 8
let users = [
  { username: "giorgi", status: false },
  { username: "levani", status: false },
  { username: "anna", status: true },
];

for (let index = 0; index < users.length; index++) {
  if (users[index].status === true) {
    console.log(users[index].username);
  }
}

// 9

let array7 = [32, 14, null, "40", 50];

for (let index = 0; index < array7.length; index++) {
  const element = array7[index];
  if (typeof element === "number" && element % 5 === 0) {
    console.log(element);
  }
}

//10
let array8 = [
  [2, 3, 5, 11],
  [1, 35, 11],
  [12, 36, 24],
];
for (const element of array8) {
  for (const element1 of element) {
    if (element1 > 30) {
      console.log(element1);
    }
  }
  console.log(element);
}
