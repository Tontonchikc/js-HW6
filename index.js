let i = 1;

while (i <= 10) {
  console.log(i);
  i++;
}

for (let i = 1; i <= 20; i++) {
  if (i % 2 != 0) {
    continue;
  }

  console.log(i);
}

const number = 7;

for (let i = 1; i <= 10; i++) {
  console.log(`${number} * ${i} = ${number * i}`);
}


const n = Number(prompt("Введіть число n"));

for (let i = 1; i <= 100; i++) {
  if (i >= n) {
    break;
  }

  console.log(i);
}

let o = 1;

while (o <= 20) {
  if (o % 3 === 0) {
    o++;
    continue;
  }

  console.log(o);
  o++;
}