// import { baseURL } from "./config";
import qs from 'querystringify';


let HEADERS: any = {
  Accept: 'application/json',
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': "*",
  "charset": "utf-8",
  'ngrok-skip-browser-warning': 'true',
  // "Authorization": " Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiI0IiwianRpIjoiN2Y5YjQ4MmFjNDNjZjZhZDU4MjBmYWM5NDI0YzE3MjA5NDkwNzBhNzRiNDk3MTVjYTBkZjliNWU2ZjJiMWU0YjFjYmZlNjA0YmQ3OTk4NzMiLCJpYXQiOjE3MTA4MzQ0MzcuOTE0Mzg4LCJuYmYiOjE3MTA4MzQ0MzcuOTE0MzkzLCJleHAiOjE3NDIzNzA0MzcuOTA0OTcsInN1YiI6IjI0Iiwic2NvcGVzIjpbXX0.Xkjl65hvVhZCv2NoczsUrdWgvKphOIC3Ft9gdDgnM07HIN6UfCJFhP0jel73Vpha7BWu_I4xvCOAiIO0aFDuflvxbIWdWIYdJDhKBCiC-aZbTkmpjznk7EOB89I6cvj-4Raqp8qMl_9_IHff_KrH0v42TOC-1LZplnrMgLSeVmFwX8SVqFIfJq7R9vOOjtxLpZjW2TTwDBz_7Bj664UkvW75k6tIoJamrdgxB20nZfMd2L-hxGr2bS_YC3YCH1GeoUp_kxEyf8V1clXVsPwonqqfBJrjMxzh4ARN9KR55_SAWZxUQXp5eGW_Y1ATBigGL5c5cNZ0KjqoW7XH_oSdnWfVDQ8MHtZ9p9ARjeJdUl9YfBoRd5sfTaWsxOrZ_u9onl4ZU_UzShLJdbVbOALaYHz-TEHMZ-ONvZIW8TSFbDCtbFT-h6IGtCo5WT-xdDS4-_hCNIRksiDMzlFw5b7NkHEl8Ag8yd0873PvMWkfmhGSonRn6Nxd4NVVqNcBSd_0lFUC5RX-DrUY1dRmdEuErU6ZgD8IAjbndkFfireimL_eymxwoeFuPiDiqBYXYwTxll8uLKxg_Rwh15wb5ubWFZHqmarEtPZso0WNAy9UBChKQB30g1vnswOo5318C7s6ig1INPVALoq3YOYfL66gUVrQ4Tltb1iZ09ACGmgE0ls"
};
console.log("HEADERS", HEADERS);


export let baseURL = 'https://my.ores.vn';
export let baseURLImage = 'https://api-sales.ores.vn';

class BaseResponse {
  Data: any = null;

  Status: boolean = false;

  Message: string = '';

  Code: any = null;
}


const onResponse = async (request, result) => {
  const obj = new BaseResponse();

  try {
    const body = await result.json();

    if (result.status === 401) {
      obj.Data = null;
      obj.Status = false;
      obj.Code = null;
      return obj;
    }

    if (result.status !== 200) {
      obj.Data = null;
      obj.Status = false;
      obj.Message = body.msg;
      obj.Code = body.code;
      return obj;
    }
    if (result.status === 200) {
      if (body.status) {
        obj.Data = body;
        obj.Status = true;
        obj.Message = body.msg;
        return obj;
      }
      obj.Data = null;
      obj.Status = false;
      obj.Message = body.msg;
      obj.Code = body.code;
      return obj;
    }

    // SUCCESS: Return valid response
    return obj;
  } catch (e) {
    // consoleLog('e', e)
    obj.Data = null;
    obj.Status = false;
    obj.Message = 'Có lỗi xảy ra';
    return obj;
  }
};

const gateway_server = {
  post: async (endpoint: string, params: object) => {
    const url = baseURL + endpoint;
    const options = {
      method: 'POST',
      body: JSON.stringify(params),
      headers: HEADERS,
    };
    const request = {
      url,
      options,
    };
    return fetch(url, options).then((result) => onResponse(request, result));
  },

  get: async (endpoint: string, params: object = {}) => {
    const url = `${baseURL}${endpoint}${qs.stringify(params, true)}`;
    const options = {
      method: 'GET',
      headers: HEADERS,
    };
    const request = {
      url,
      options,
    };

    return fetch(url, options).then((result) => onResponse(request, result));
  },

  put: async (endpoint: string, params: object) => {
    const url = baseURL + endpoint;
    const options = {
      method: 'PUT',
      headers: HEADERS,
      body: JSON.stringify(params),
    };
    const request = {
      url,
      options,
    };
    return fetch(url, options).then((result) => onResponse(request, result));
  },

  delete: async (endpoint: string, params?: object) => {
    const url = `${baseURL}${endpoint}${qs.stringify(params!, true)}`;
    const options = {
      method: 'DELETE',
      headers: HEADERS,
    };
    const request = {
      url,
      options,
    };
    return fetch(url, options).then((result) => onResponse(request, result));
  },


};

const setToken = (_token: string) => {
  if (_token) {
    HEADERS = {
      ...HEADERS,
      Authorization: `Bearer ${_token}`,
    };
  } else {
    HEADERS = {
      ...HEADERS,
    };
    delete HEADERS.Authorization;
  }
};

export { gateway_server, setToken };

