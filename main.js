const CardNumberInp = document.querySelector(".Card-number > input")
const cardShow = document.querySelectorAll(".card-box >div:nth-of-type(2) >input")
const CardHolder = document.querySelector(".Card-holder > input")
const NameFamily = document.querySelector("#NameFamily")
const month = document.querySelector("#month")
const years = document.querySelector("#years")
const cvv = document.querySelector("#cvv")
const cvvDate = document.querySelector("#cvvDate")


CardNumberInp.addEventListener("input", () => {
    const cNum = CardNumberInp.value.slice(0, 16); 

    const parts = [
        cNum.slice(0, 4),
        cNum.slice(4, 8),
        cNum.slice(8, 12),
        cNum.slice(12, 16)
    ];

    cardShow.forEach((input, i) => {
        input.value = parts[i] || "";
    });

    if (cNum.length === 16) {
        CardHolder.focus();
    }
});

CardHolder.addEventListener("input", () => {
    NameFamily.textContent = CardHolder.value
})


month.addEventListener('change', (e) => {
    document.querySelector("#monthDate").textContent = e.target.value
})
years.addEventListener('change', (e) => {
    document.querySelector("#yearDate").textContent = e.target.value;
});

let isFlipped = false;
const Container = document.querySelector(".container");
cvv.addEventListener("click", () => {
    if (!isFlipped) {
        Container.classList.toggle("flipped");
        isFlipped = true
    }
});

cvv.addEventListener("input", (e) => {
    let x = cvv.value.slice(0, 3)
    cvvDate.textContent = x

})


const otherInp = document.querySelectorAll('.otherInp')

otherInp.forEach(input => {
    input.addEventListener('click', () => {
        if (isFlipped) {
            Container.classList.toggle("flipped");
            isFlipped = false
        }
    })
});

