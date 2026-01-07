import axios from "axios";
const api = axios.create({
        baseURL:  "https://v6.exchangerate-api.com/v6/567d1ca4e4146a6c20917c15",
    }
)


export const currencyConverter = (fromCurrency, toCurrency, amount) => {
    return api.get(`/pair/${fromCurrency}/${toCurrency}/${amount}`);
};
