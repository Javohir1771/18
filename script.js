let rate = document.querySelector('#rate')
let to = document.querySelector('#to')
let result = document.querySelector('#result')
let btn = document.querySelector('#btn')
let from = document.querySelector("#from")

const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': '293076d2ffmshab4158d34941a2cp174986jsn4257ff352619',
        'x-rapidapi-host': 'currency-conversion-and-exchange-rates.p.rapidapi.com'
    }
};

async function getData() {
    const symbolApi = "https://currency-conversion-and-exchange-rates.p.rapidapi.com/symbols";
    try {
        const response = await fetch(symbolApi, options);
        const resData = await response.json();
        const data = Object.keys(resData.symbols);

        data.forEach((item) => {
            let option1 = document.createElement('option');
            option1.value = item;
            option1.textContent = item;
            from.appendChild(option1);

            let option2 = document.createElement('option');
            option2.value = item;
            option2.textContent = item;
            to.appendChild(option2);
        });

        from.value = "USD";
        to.value = "UZS";

    } catch (error) {
        console.error(error);
    }
}

async function convertCurrency() {
    const amount = rate.value || 1;
    const fromCurrency = from.value;
    const toCurrency = to.value;

    if (!amount || amount <= 0) {
        result.innerHTML = "Avval miqdor kiriting!";
        return;
    }

    const url = `https://currency-conversion-and-exchange-rates.p.rapidapi.com/convert?from=${fromCurrency}&to=${toCurrency}&amount=${amount}`;

    try {
        const response = await fetch(url, options);
        const data = await response.json();
        result.innerHTML = `${amount} ${fromCurrency} = <b>${data.result}</b> ${toCurrency}`;
    } catch (error) {
        console.error(error);
        result.innerHTML = "Xatolik yuz berdi!";
    }
}

getData();

btn.addEventListener("click", convertCurrency);





