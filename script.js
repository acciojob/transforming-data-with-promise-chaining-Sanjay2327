const div = document.getElementById("output");
const input = document.getElementById("ip");
const btn = document.getElementById("btn");


const promise1 = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            div.innerHTML = `<p>Result : ${input.value}</p>`
            resolve(`${input.value}`)
        }, 2000);
    })
}

const promise2 = (mul) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            let multi = mul * 2;
            div.innerHTML = `<p>Result : ${multi}</p>`
            resolve(`${multi}`)
        }, 2000);
    })
}

const promise3 = (sub) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            let substraction = sub - 3;
            div.innerHTML = `<p>Result : ${substraction}</p>`
            resolve(`${substraction}`)
        }, 1000);
    })
}

const promise4 = (divide) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            let division = divide / 2;
            div.innerHTML = `<p>Result : ${division} </p>`
            resolve(`${division}`)
        }, 1000);
    })
}

const promise5 = (add) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            addition = parseInt(add) + 10;
            div.innerHTML = `<p>'Final Result: ${addition}</p>`
            resolve(`${addition}`)
        }, 1000);
    })
}

btn.addEventListener("click", (e) => {
    e.preventDefault()
    promise1().then((data1) => promise2(data1))
        .then((data2) => promise3(data2))
        .then((data3) => promise4(data3))
        .then((data4) => promise5(data4))
        .then((data5) => data5)
})