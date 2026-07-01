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
