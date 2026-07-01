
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
