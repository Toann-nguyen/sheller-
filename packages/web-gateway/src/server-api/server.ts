// import { baseUrl } from "./config";
import qs from 'querystringify';
let HEADERS: any = {
  "Authorization": "Basic cmVzX2luc3RhbmNlX21uZzpCSUdZSHI4V2c2SWdCemM=",
  Accept: 'application/json',
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': "*"
};
export let baseUrl = "https://dev.api-enterprises.ores.vn";

class BaseResponse {
  Data: any = null;

  Status: boolean = false;

  Message: string = '';

  Code: any = null;
}


const onResponseVietQR = async (request: any, result: any) => {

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
        // obj.Message = body.msg;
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
    obj.Data = null;
    obj.Status = false;
    obj.Message = 'Có lỗi xảy ra';
    return obj;
  }
};

const server = {
  post: async (endpoint: string, params: object) => {
    // tronLog('params', params);
    const url = baseUrl + endpoint;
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
    const url = `${baseUrl}${endpoint}${qs.stringify(params, true)}`;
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


export { server };

