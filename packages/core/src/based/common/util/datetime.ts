import moment from 'moment';

export function ConvertToDateTimeWithTimeZone(
  timeUTC: Date,
  timezone = '+07:00'
) {
  const format = 'YYYY/MM/DD HH:mm:ss ZZ';
  moment.updateLocale('en', {
    meridiem(hour, minute) {
      if (hour < 12 && minute < 59) {
        return 'SA';
      }
      return 'CH';
    },
  });
  return moment(timeUTC, format).utcOffset(timezone).format('HH:mm DD-MM-YYYY');
}

export function ConvertToDateTime(datetime: Date) {
  return moment(datetime, 'YYYY-MM-DDTHH:mm:ss').format('DD-MM-YYYY HH:mm');
}
export function ConvertToDate(datetime: Date) {
  return moment(datetime, 'YYYY-MM-DDTHH:mm:ss').format('HH:mm DD-MM-YYYY');
}

export function ConvertToDay(timeUTC: Date, timezone = '+07:00') {
  const format = 'YYYY/MM/DD HH:mm:ss ZZ';
  return moment(timeUTC, format).utcOffset(timezone).format('DD/MM/YYYY');
}
export function ConvertToHour(timeUTC, timezone = '+07:00') {
  const format = 'YYYY/MM/DD HH:mm:ss ZZ';
  moment.updateLocale('en', {
    meridiem(hour, minute) {
      if (hour < 12 && minute < 59) {
        return 'SA';
      }
      return 'CH';
    },
  });
  return moment(timeUTC, format).utcOffset(timezone).format('hh:mm a');
}

export function ConvertToHHmm(timeUTC, timezone = '+07:00') {
  const format = 'YYYY/MM/DD HH:mm:ss ZZ';
  moment.updateLocale('en', {
    meridiem(hour, minute) {
      if (hour < 12 && minute < 59) {
        return 'SA';
      }
      return 'CH';
    },
  });
  return moment(timeUTC, format).utcOffset(timezone).format('HH:mm');
}

export const formatDateNow = (time: Date) => {
  return moment(time).format('DD [tháng] MM, Y');
};

export const secondsToHms = (timer) => {
  let h = String(Math.floor(timer / 3600));
  let m = String(Math.floor(timer / 60) % 60);
  let s = String(timer % 60);
  if (Number(h) < 10) h = `0${h}`;
  if (Number(m) < 10) m = `0${m}`;
  if (Number(s) < 10) s = `0${s}`;
  return `${h}:${m}:${s}`;
};
export function ConvertToDateType(timeUTC: Date, timezone = '+07:00') {
  const format = 'YYYY/MM/DD HH:mm:ss ZZ';
  moment.updateLocale('en', {
    meridiem(hour, minute) {
      if (hour < 12 && minute < 59) {
        return 'SA';
      }
      return 'CH';
    },
  });
  return moment(timeUTC, format).format('DD/MM/YYYY');
}
export function ConvertTimestampToDate(unix_timestamp: number) {
  const date = new Date(unix_timestamp * 1000);
  return ConvertToDateType(date);
}
export function ConvertTimestampToDateTime(unix_timestamp: number) {
  const date = new Date(unix_timestamp * 1000);
  return ConvertToDateTime(date);
}

export function ConvertTimestampTime(unix_timestamp: number) {
  const hours = Math.floor(unix_timestamp / 60 / 60);
  const minutes = Math.floor(unix_timestamp / 60) - hours * 60;
  return `${hours}:${minutes}`;
}

export function getDate(datetime: Date) {
  return moment(datetime, 'YYYY-MM-DDTHH:mm:ss').format('DD-MM-YYYY');
}


moment.updateLocale('vi', {
  relativeTime: {
    future: 'in %s',
    past: '%s',
    s: 'giây trước',
    ss: '%d giây',
    m: '1 phút',
    mm: '%d phút',
    h: '1 giờ',
    hh: '%d giờ',
    d: '1 ngày',
    dd: '%d ngày',
    M: '1 tháng',
    MM: '%d tháng',
    y: '1 năm',
    yy: '%d năm'
  }
});

export const convertUTCTolocalTime = (utcTime, format = 'hh:mm DD/MM/YYYY') => {
  const localDate = moment.utc(utcTime).local();
  return localDate.format(format);
}

export function formatDateString(date) {
  const now = moment();
  const inputDate = moment(date);

  if (inputDate.isSame(now, 'day')) {
    // Nếu là hôm nay
    return inputDate.format('HH:mm');
  } else if (inputDate.isSame(now.clone().subtract(1, 'day'), 'day')) {
    // Nếu là hôm qua
    return `Hôm qua, ${inputDate.format('HH:mm')}`;
  } else if (now.diff(inputDate, 'days') < 7) {
    // Nếu trong vòng 7 ngày
    return `${inputDate.format('dddd')}, ${inputDate.format('HH:mm')}`;
  } else if (inputDate.isSame(now, 'year')) {
    // Nếu cùng năm
    return inputDate.format('DD/MM');
  } else {
    // Nếu khác năm
    return inputDate.format('DD/MM/YYYY');
  }
}

export function formatDateStringV2(date) {
  const now = moment();
  const inputDate = moment(date);

  if (inputDate.isSame(now, 'day')) {
    // Nếu là hôm nay
    return `Hôm nay, ${inputDate.format('HH:mm')}`;
  } else if (inputDate.isSame(now.clone().subtract(1, 'day'), 'day')) {
    // Nếu là hôm qua
    return `Hôm qua, ${inputDate.format('HH:mm')}`;
  } else if (now.diff(inputDate, 'days') < 7) {
    // Nếu trong vòng 7 ngày
    return `${inputDate.format('dddd')}, ${inputDate.format('HH:mm')}`;
  } else if (inputDate.isSame(now, 'year')) {
    // Nếu cùng năm
    return inputDate.format('DD/MM');
  } else {
    // Nếu khác năm
    return inputDate.format('DD/MM/YYYY');
  }
}