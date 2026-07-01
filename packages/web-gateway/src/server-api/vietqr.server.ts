// import { baseUrl } from "./config";
import qs from 'querystringify';
let HEADERS: any = {
  Accept: 'application/json',
  'Content-Type': 'application/json',
};
export let baseUrlVietQR = "https://api.vietqr.io";

class BaseResponse {
  Data: any = null;

  Status: boolean = false;

  Message: string = '';

  Code: any = null;
}

const onResponse = async (request: any, result: any) => {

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

      if (body.code == "00") {
        obj.Data = body.data;
        obj.Status = true;
        obj.Message = body.desc;
        return obj;
      }
      obj.Data = null;
      obj.Status = false;
      obj.Message = body.desc;
      obj.Code = body.code;
      return obj;
    }

    // SUCCESS: Return valid response
    return obj;
  } catch (e) {
    obj.Data = null;
    obj.Status = false;
    obj.Message = 'Có lỗi xảy ra';
    return obj;
  }
};

const vietqr_server = {
  post: async (endpoint: string, params: object) => {
    // tronLog('params', params);
    const url = baseUrlVietQR + endpoint;
    const options = {
      method: 'POST',
      body: JSON.stringify(params),
      headers: HEADERS,
    };
    const request = {
      url,
      options,
    };
    // tronLog(request);
    return fetch(url, options).then((result) => onResponse(request, result));
  },

  get: async (endpoint: string, params: object = {}) => {
    // tronLog('params', params);
    const url = `${baseUrlVietQR}${endpoint}${qs.stringify(params, true)}`;
    // tronLog(url);
    const options = {
      method: 'GET',
      headers: HEADERS,
    };
    const request = {
      url,
      options,
    };
    // tronLog(request);
    return fetch(url, options).then((result) => onResponse(request, result));
  },
};


export { vietqr_server };
