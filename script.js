const div = document.getElementById("output");
const input = document.getElementById("ip");
const btn = document.getElementById("btn");


const promise1 = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            let value = input.value ;
            resolve(div.innerHTML = `${value}`)
        }, 2000);
    })
}

const promise2 = (display) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            let mul = display * 2;
            resolve(div.innerHTML = `${mul}`)
        }, 2000);
    })
}

const promise3 = (sub) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(div.innerHTML = `${sub - 3}`)
        }, 1000);
    })
}

const promise4 = (divide) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(div.innerHTML = `${divide / 2}`)
        }, 1000);
    })
}

const promise5 = (add) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            let addition = parseInt(add) + 10 ;
            resolve(div.innerHTML = `${addition}`)
        }, 1000);
    })
}

btn.addEventListener("click", () => {
    promise1().then((data1) => promise2(data1))
        .then((data2) => promise3(data2))
        .then((data3) => promise4(data3))
        .then((data4) => promise5(data4))
        .then((data5) => data5)
})