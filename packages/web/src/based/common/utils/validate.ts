export function isNumeric(value) {
  return /^(?=\d)(\d{1,3}(\.\d{3})*(\.\d+)?|\d+(\.\d+)?)$/.test(value)
}

export function isObject(value) {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  );
}

export function onChangeToNumber(value): string {
  if (isNumeric(value)) {
    console.log(value)
    return value;
  } else {
    console.log(0)
    return "0"
  }
}


export function firstLetterUppercase(str?: string): string {
  if (!str) {
    return "";
  }
  return str.charAt(0).toUpperCase();
}

export const getTheFirstLetter = (str?: string) => {
  if (!str) {
    return "";
  }
  return str.charAt(0);
}

export function shorturnStringByLength(value: string, maxLength: number): string {
  if (value.length > maxLength) {
    return value.slice(0, maxLength) + '...';
  }
  return value;
}
