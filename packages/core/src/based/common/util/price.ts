
export function BuilderPrice(priceSetting, typeCustomer, counting_unit_id) {
    let price = 0;
    if (priceSetting && priceSetting.length > 0 && !counting_unit_id) {
        let item = priceSetting.find(x => x.customer_group_id === typeCustomer)
        if (item) {
            price = item.price;
        } else {
            price = priceSetting.find(x => x.customer_group_id === 0).price;
        }
    }
    if (priceSetting.length > 0 && counting_unit_id) {
        let item = priceSetting.find(x => x.customer_group_id === typeCustomer && x.counting_unit_id === counting_unit_id);
        if (item) {
            price = item.price;
        } else {
            price = priceSetting.find(x => x.customer_group_id === 0).price;
        }
    }
    return price;
}


export const convertNumberToVietnameseWords = (number) => {
    const unit = ['nghìn', 'triệu', 'tỷ', 'nghìn tỷ', 'triệu tỷ', 'tỷ tỷ'];
    const digit = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
    const hundred = 'trăm';
    const separator = ' ';

    function readThreeDigits(num) {
        let result = '';
        const hundredDigit = Math.floor(num / 100);
        const tenDigit = Math.floor((num % 100) / 10);
        const oneDigit = num % 10;

        if (hundredDigit > 0) {
            result += digit[hundredDigit] + separator + hundred + separator;
        }

        if (tenDigit === 0 && oneDigit === 0) {
            return result.trim();
        }

        if (tenDigit === 0 && oneDigit > 0) {
            result += 'lẻ' + separator + digit[oneDigit];
            return result.trim();
        }

        if (tenDigit === 1) {
            result += 'mười';
        } else {
            result += digit[tenDigit] + separator + 'mươi';
        }

        if (oneDigit > 0) {
            result += separator + digit[oneDigit];
        }

        return result.trim();
    }

    if (number === 0) {
        return 'không đồng';
    }

    let result = '';
    let index = 0;

    while (number > 0) {
        const threeDigits = number % 1000;
        if (threeDigits > 0) {
            result = readThreeDigits(threeDigits) + separator + unit[index] + separator + result;
        }
        number = Math.floor(number / 1000);
        index++;
    }

    return result.trim() + ' đồng';
}