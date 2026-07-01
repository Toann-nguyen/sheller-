// import { hresUrl } from "./config";
import axios from 'axios';
import qs from 'querystringify';
import { consoleLog } from '../common/util/log';
let HEADERS: any = {
  Accept: 'application/json',
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': "*",
  Authorization: `Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiOWIzMzM1MzdmNTE4NDUyZWYwMzI0NDQ3ZTdhMDljZjgxNjZkODNkYzc1NGViYjMzZDBiOGQ5NzZjYWUyNDQxOTc4NmM2NDc2YTZiOTEzNDQiLCJpYXQiOjE3MTg2MTc5NDEuNDcxNjg5LCJuYmYiOjE3MTg2MTc5NDEuNDcxNjk4LCJleHAiOjE3NTAxNTM5NDEuNDY0OTgxLCJzdWIiOiIyMSIsInNjb3BlcyI6W119.dH1uKNt1AOJTZXDJOkxvmLuxB6Zpyrj20Cu823B4zIdddXmfU8DZlXkzlVhgzk-AZH6IhDII_Hdi2Aw1uKUThGUxhHD4hl5LDLWVdHB5Lc_9w4FhZqqIVDOSfOuuYup90eIZmkX05kzY_b2sjyt1OpVbXyF7wAo5df9lwfOroMeiYKvgBuif2TQSoBo1u2QHXfBZUXnCW2JvcXp43vXjAeShxg8lIw-GZyH3STN_k9RRa9xRGOb99b6Lx0gMrFEfphpTDVEd0tb2_DNiqLrDzDrtAq37R-iJ0Cnz71dqFPDVU21XRwHuVIB75OPDpsNK7X9UjpygpPYrUUqXcThrXxlvWV806hxtMHG9Jhzc5UOlXmLhrr0hxuOtEiQRmtKCZjuDNnjIygGockijsS3uMqcd8sXEY1MEiSrgAkbF4TAyxZDLdUXFF3mi4KD1NbAi7PjejURQ8wVcVtxQvSOXC-firTuDHfCqnRTxBpai2aYH6t5VsndNmnqFnnvzBAk8drthF-yTIT8bSlLhcKk5K8Ar-urM-HgRNMPgWz4RbLV8GWQqb4SZ2kjCxAauRFoXJXZ4AcuEb7GzF6CLQsi-1gbQLc9HK4JXREcg-5KZTVfbh3cV6knWVVaGyY8p3a2Dkt32G1NyucaOpf0PlY0GiMVEmcTnsCrL52FuGf-tQ84`

};

export let hresUrl = "https://hres.ores.vn";

class BaseResponse {
  Data: any = null;

  Status: boolean = false;

  Message: string = '';

  Code: any = null;
}

const onResponseAxios = async (request, result) => {

  const obj = new BaseResponse();
  try {
    console.log('result', result)
    const body = await result.data;
    console.log('body1111', body);
    if (result.status === 401) {
      obj.Data = null;
      obj.Status = false;
      return obj;
    }

    if (result.status !== 200) {
      obj.Data = null;
      obj.Status = false;
      obj.Message = body.message;
      return obj;
    }
    if (result.status === 200) {
      if (body.success) {
        obj.Data = body.data;
        obj.Status = true;
        obj.Message = body.message;
        return obj;
      }
      obj.Data = null;
      obj.Status = false;
      obj.Message = body.message;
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
      return obj;
    }

    if (result.status !== 200) {
      obj.Data = null;
      obj.Status = false;
      obj.Message = body.message;
      return obj;
    }
    if (result.status === 200) {
      if (body.success) {
        obj.Data = body.data;
        obj.Status = true;
        obj.Message = body.message;
        return obj;
      }
      obj.Data = null;
      obj.Status = false;
      obj.Message = body.message;
      return obj;
    }

    // SUCCESS: Return valid response
    return obj;
  } catch (e) {
    consoleLog('e', e)
    obj.Data = null;
    obj.Status = false;
    obj.Message = 'Có lỗi xảy ra';
    return obj;
  }
};

const hresServer = {
  post: async (endpoint: string, params: object) => {
    const url = hresUrl + endpoint;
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

  multipartost: async (endpoint: string, params: object) => {
    try {
      const url = hresUrl + endpoint;
      let res = await axios({
        baseURL: url,
        method: 'POST',
        data: params,
        headers: { ...HEADERS, 'Content-Type': 'multipart/form-data' },
      })
      // console.log('ressss', res)
      return onResponseAxios(null, res);
    } catch (e: any) {
      return onResponseAxios(null, e?.response);
    }
    // return fetch(url).then((result) => onResponse(request, result));
  },

  get: async (endpoint: string, params: object = {}) => {
    const url = `${hresUrl}${endpoint}${qs.stringify(params, true)}`;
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
    const url = hresUrl + endpoint;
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
    const url = `${hresUrl}${endpoint}${qs.stringify(params!, true)}`;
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

export { hresServer };

