import { MutableRefObject } from "react";

export function ConvertSecondToTime(times: number = 0) {
  let h = String(Math.floor(times / 3600));
  let m = String(Math.floor(times / 60) % 60);
  let s = String(times % 60);
  if (Number(h) < 10) h = `0${h}`;
  if (Number(m) < 10) m = `0${m}`;
  if (Number(s) < 10) s = `0${s}`;
  if (h === '00') {
    return `00:${m}:${s}`;
  } else {
    return `${h}:${m}:${s}`;
  }
}

export function MMss(timer: number) {
  let minutes = parseInt(String(timer / 60), 10).toString();
  let seconds = parseInt(String(timer % 60), 10).toString();
  minutes = Number(minutes) < 10 ? `0${minutes}` : minutes;
  seconds = Number(seconds) < 10 ? `0${seconds}` : seconds;
  return `${minutes}:${seconds}`;
}
// export const groupDataLiveClass = (arrays) => {
//   const groupToValue = arrays.reduce((r, a) => {
//     // eslint-disable-next-line no-param-reassign
//     r[a.date] = [...(r[a.date] || []), a];
//     return r;
//   }, {});
//   const groups = Object.keys(groupToValue).map((key) => {
//     return { Date: key, groups: groupToValue[key] };
//   });
//   return groups;
// };
export const groupData = (arrays, field: string) => {
  if (!Array.isArray(arrays)) return [];
  const groupToValue = arrays.reduce((r, a) => {
    // eslint-disable-next-line no-param-reassign
    r[a[field]] = [...(r[a.date] || []), a];
    return r;
  }, {});
  const groups = Object.keys(groupToValue).map((key) => {
    return { Date: key, groups: groupToValue[key] };
  });
  return groups;
};

export const convertNumberToCurrency = (number: number, isEnd = true): string => {
  const preDefineValue = [
    { value: 1_000_000_000, symbol: ' tỷ ' },
    { value: 1_000_000, symbol: ' triệu ' },
    { value: 1_000, symbol: ' nghìn ' },
    { value: 100, symbol: ' trăm ' },
    { value: 10, symbol: ' mươi ' },
  ];
  const units = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

  if (number === 0) return isEnd ? 'không' : '';

  for (let i = 0; i < preDefineValue.length; i++) {
    if (number >= preDefineValue[i].value) {
      const remainder = number % preDefineValue[i].value;
      const quotient = Math.floor(number / preDefineValue[i].value);
      let quotientString = convertNumberToCurrency(quotient, false).trim();
      let remainderString = convertNumberToCurrency(remainder, false).trim();

      // Handle cases with "linh" (zero) in hundreds and thousands
      if (remainder === 0) {
        return (quotientString + preDefineValue[i].symbol).trim();
      } else if (preDefineValue[i].value === 100) {
        // Special handling for hundreds with "linh"
        if (remainder < 10) return `${quotientString} ${preDefineValue[i].symbol} linh ${units[remainder]}`;
        return `${quotientString} ${preDefineValue[i].symbol} ${remainderString}`;
      } else if (preDefineValue[i].value === 1_000) {
        // Special handling for thousands with "không trăm linh"
        if (remainder < 100) {
          remainderString = `không trăm ${remainder < 10 ? 'linh ' : ''}${remainderString}`;
        }
        return `${quotientString} ${preDefineValue[i].symbol} ${remainderString}`;
      } else if (preDefineValue[i].value === 10) {
        // Handling for tens with specific Vietnamese linguistic rules
        if (quotient === 1) return `mười ${remainder > 0 ? units[remainder] : ''}`;
        if (remainder === 4) return `${quotientString} ${preDefineValue[i].symbol} tư`;
        if (remainder === 5) return `${quotientString} ${preDefineValue[i].symbol} lăm`;
        return `${quotientString} ${preDefineValue[i].symbol} ${units[remainder]}`;
      } else {
        return `${quotientString} ${preDefineValue[i].symbol} ${remainderString}`;
      }
    }
  }

  // Handle units and numbers below 10
  if (number < 10) return units[number];
  if (number === 10) return 'mười';
  if (number > 10 && number < 20) return `mười ${units[number % 10]}`;
  if (number % 10 === 0) return `${units[Math.floor(number / 10)]} mươi`;
  if (number % 10 === 4) return `${units[Math.floor(number / 10)]} mươi tư`;
  if (number % 10 === 5) return `${units[Math.floor(number / 10)]} mươi lăm`;
  
  // General case for other tens
  return `${units[Math.floor(number / 10)]} mươi ${units[number % 10]}`;
}


export const  convertNumberToWords = (num: number): string => {
  const units: string[] = ['', 'nghìn', 'triệu', 'tỷ'];
  const digits: string[] = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

  if (num === 0) return 'không đồng';

  const chunks: number[] = [];
  let tempNum: number = num;

  // Chia số thành các nhóm ba chữ số
  while (tempNum > 0) {
      chunks.push(tempNum % 1000);
      tempNum = Math.floor(tempNum / 1000);
  }

  const words: string[] = [];

  for (let i = 0; i < chunks.length; i++) {
      const chunk: number = chunks[i];
      if (chunk === 0) continue;

      const chunkWords: string[] = [];
      const hundreds: number = Math.floor(chunk / 100);
      const tens: number = Math.floor((chunk % 100) / 10);
      const ones: number = chunk % 10;

      // Xử lý hàng trăm
      if (hundreds > 0) {
          chunkWords.push(digits[hundreds]);
          chunkWords.push('trăm');
      }

      // Xử lý hàng chục
      if (tens > 1) {
          chunkWords.push(digits[tens]);
          chunkWords.push('mươi');
          if (ones > 0) {
              chunkWords.push(digits[ones]);
          }
      } else if (tens === 1) {
          chunkWords.push('mười');
          if (ones > 0) {
              chunkWords.push(digits[ones]);
          }
      } else if (ones > 0) {
          chunkWords.push(digits[ones]);
      }

      // Thêm đơn vị
      chunkWords.push(units[i]);
      words.unshift(chunkWords.join(' ').trim());
  }

  return words.join(' ').trim();
}


// Final wrapper function to ensure 'đồng' is added at the end if needed
export const convertNumberToCurrencyWithDong = (number: number) => {
  return upperCaseFirstLetter(convertNumberToCurrency(number)) + ' đồng';
}


const upperCaseFirstLetter = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export const wrappingFullName = (lastName?: string, midName?: string, firstName?: string) => {
  let fullName = '';
  if (lastName) {
    fullName += lastName + ' ';
  }
  if (midName) {
    fullName += midName + ' ';
  }
  if (firstName) {
    fullName += firstName;
  }
  return fullName;
}

export const convertObjectToFile = async (fileObject) => {
  const response = await fetch(fileObject.url);
  const blob = await response.blob();
  const file = new File([blob], fileObject.filename, { type: 'application/pdf' });
  return file;
};

export const changQtyToNumber = (value, inputCurrencyRef:MutableRefObject<any> ) => {
  let valueReturn = "0"
  if(value == "") {
   return  "0"
  }
   if (isNaN(value)) {
       setTimeout(() => {
           inputCurrencyRef.current.clearInput()
       })
   } else {
       valueReturn = value;
   }
   return valueReturn;
}
