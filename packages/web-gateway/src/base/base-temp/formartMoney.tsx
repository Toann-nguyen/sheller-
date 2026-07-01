export const FormartMoney = (money: number) => {
    return money.toLocaleString('en-US').replace(/,/g, '.')
}