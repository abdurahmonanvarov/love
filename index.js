// for (let i = 1; i <= 20; i++) {
//     document.body.innerHTML += i + ". I love you<br>";
// }

const button = document.getElementById("button");
const clearBtn = document.getElementById("clearBtn");
const input = document.getElementById("numberInput");

// Click button → inputdagi son bo‘yicha natija chiqarish
button.addEventListener("click", () => {
    const value = Number(input.value);

    // eski natijalarni tozalash (DOMni qayta render qilish)
    const existing = document.querySelectorAll(".p");
    existing.forEach(p => p.remove());

    if (value <= 0 || isNaN(value)) {
        alert("Iltimos, to‘g‘ri son kiriting!");
        return;
    }

    for (let i = 1; i <= value; i++) {
        const p = document.createElement("p");
        p.className = "p";
        p.textContent = `${i}. I love you ❤️`;
        document.body.appendChild(p);
    }
});

// Clear button → input va natijalarni tozalash
clearBtn.addEventListener("click", () => {
    input.value = ""; // inputni tozalash

    // natijalarni tozalash → sahifa qayta renderlangan kabi bo‘ladi
    const existing = document.querySelectorAll(".p");
    existing.forEach(p => p.remove());
});




// | Loop       | Nima uchun       | Qachon         |
// | ---------- | ---------------- | -------------- |
// | `for`      | Sanash           | 1–20, 10 marta |
// | `for...in` | Obyekt kalitlari | name, age      |
// | `for...of` | Array qiymatlari | [1,2,3]        |


// let data = {};

// for (let i = 1; i <= 20; i++) {
//     data[i] = "I love you";
// }

// for (let key in data) {
//     document.body.innerHTML += key + ". " + data[key] + "<br>";
// }
// console.log(data);
