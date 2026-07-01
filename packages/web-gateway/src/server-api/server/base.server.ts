// import { baseUrl } from "./config";
import axios from 'axios';
import qs from 'querystringify';
export const ORES_URL = 'https://ores.reseller.dev.ows.vn';

let HEADERS: any = {
  Accept: 'application/json',
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': "*",
  "charset": "utf-8",
  "Authorization"  :  "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiM2U0YjYxZmQ0NmM3MzEzMTE1Y2Q4Nzk4MzdkYzY0MzNjMGMyOTQyNzgyZWJjOGM2NDc3MTIwMjEzOTA4Yjg5MWY0YjI4NzllNmIzODczNmMiLCJpYXQiOjE3MDE3NDYzMzAuMTI2MDI1LCJuYmYiOjE3MDE3NDYzMzAuMTI2MDMzLCJleHAiOjE3MzMzNjg3MzAuMTIwMDI2LCJzdWIiOiIxIiwic2NvcGVzIjpbXX0.lqHx8uvo1QrA9uB6I5DTIAluirB8N_RokhTALfNYEreqi75nUY-x2o0aw7WLOQWxzR4Bbfck-o4ZZOzY8Gcs7ur8lhBi2BaJJux44Ts2sTjcfU_tPidIFQO2JR40t5isRYI27JxZdaip6eipCp631izctN61gyViIEHGH5dQ3Vd9-EnFpaAEB6R0iUEAZdVb6x26CHjn8H6ESEHQzSVAbaiCPqD8vNlhTK_5WLXnF066ys0S3TbQ_ZT7kZ4zuXcj7U_kGUWNA30Hla-27vzW6CQTU_Kt5egW3Zhj1ryes8Ky9X1CNAeDVKKU47WNwwJVgRe07NYQxBJNyPnN3CU4Ga6U0Nf-YJ0GFFmq-pWAAYzsxP8TAK6680H9fRAlccKapjx_V_NIdtkJmJUKbHAC8PdWtERCHAJsrZdnpqK0jK_WR-WjnFBGhHuvWUWEZ9BEH64E3nW0m10J99o3Wne2ggR6kCLC2iMZRi_ykajep5HJ88RroiVCDcN3h-MPaXaxS6I3FmIapggFFK9L1C8xMCrWd5xI9aiMZBxH9nS61ystUOQoHRKLjy7wroiek-bYLvjaOKPYVMc3fDNUg6qD6VXp9Uu5_U29fOoBMmvSTm2R7he0XnCO3JKM3ahqtFmD-_ac6tXKKKLuJ1dyhJdt19RTAKH7AwFKWuXsqQ3k43I"
  
};
export let baseUrl = ORES_URL;

class BaseResponse {
  Data: any = null;
  Status: boolean = false;
  Message: string = '';
  Code: any = null;
}

const onResponseAxios = async (request, result) => {

  const obj = new BaseResponse();
  try {
    // console.log('result', result)
    const body = await result.data;
    // tronLog('body1111', body);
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
    console.log('e', e)
    obj.Data = null;
    obj.Status = false;
    obj.Message = 'Có lỗi xảy ra';
    return obj;
  }
};

const server = {
  post: async (endpoint: string, params: object) => {
    // tronLog('params', params);
    console.log('baseUrl111', baseUrl)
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

  put: async (endpoint: string, params: object) => {
    console.log('JSON.stringify(params)', JSON.stringify(params))
    const url = baseUrl + endpoint;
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
    const url = `${baseUrl}${endpoint}${qs.stringify(params as any, true)}`;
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

  deleteBodyParam: async (endpoint: string, params?: object) => {
    const url = baseUrl + endpoint;
    const options = {
      method: 'DELETE',
      body: JSON.stringify(params),
      headers: HEADERS,
    };
    const request = {
      url,
      options,
    };
    return fetch(url, options).then((result) => onResponse(request, result));
  },

  patch: async (endpoint: string, params?: object) => {
    const url = baseUrl + endpoint;
    const options = {
      method: 'PATCH',
      headers: HEADERS,
      body: JSON.stringify(params),
    };
    const request = {
      url,
      options,
    };
    return fetch(url, options).then((result) => onResponse(request, result));
  },

  refresh: async (endpoint: string, params: object = {}) => {
    const url = `${baseUrl}${endpoint}${qs.stringify(params, true)}`;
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

  multipartPost: async (endpoint: string, params: object) => {
    try {
      const url = baseUrl + endpoint;
      // const options = {
      //   method: 'POST',
      //   body: createFormData(params),
      //   headers: { ...HEADERS, 'Content-Type': 'multipart/form-data;boundary=abc' },
      // };
      // console.log('ủlll', url)

      // console.log('dataaaa', data)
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

  multipartPut: async (endpoint: string, params: object) => {
    try {
      const url = baseUrl + endpoint;
      // const options = {
      //   method: 'POST',
      //   body: createFormData(params),
      //   headers: { ...HEADERS, 'Content-Type': 'multipart/form-data;boundary=abc' },
      // };
      // console.log('ủlll', url)

      // console.log('dataaaa', data)
      let res = await axios({
        baseURL: url,
        method: 'PUT',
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

  binary: async (URL: string, file: object) => {
    try {
      const url = URL;
      const options: object = {
        method: 'PUT',
        body: file,
        headers: { 'Content-Type': 'application/binary' },
      };
      await fetch(url, options);

      return true;
    } catch (e) {
      console.log(e);
      return false;
    }
  },
};



export { server };

