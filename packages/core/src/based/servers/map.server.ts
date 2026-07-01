// import { baseUrl } from "./config";
import axios from 'axios';
import qs from 'querystringify';
let HEADERS: any = {
  Accept: 'application/json',
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': "localhost:3003"
};
export let baseUrlMap = "https://maps.googleapis.com";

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

    if (result.status === 200) {
      if (body.status === 'OK') {
        obj.Data = body.result;
        obj.Status = true;
        return obj;
      }
    }
    return obj;
  } catch (e) {
    obj.Data = null;
    obj.Status = false;
    obj.Message = 'Có lỗi xảy ra';
    return obj;
  }
};

const map_server = {

  get: async (endpoint: string, params: object = {}) => {
    // tronLog('params', params);
    const url = `${baseUrlMap}${endpoint}${qs.stringify(params, true)}`;
    // tronLog(url);
    const options = {
      method: 'GET',
      headers: HEADERS,
    };
    const obj = new BaseResponse();
    // tronLog(request);
    return fetch(url, options)
      .then(response => {
        if (!response.ok) {
          return obj;
        }
        return response.json();
      })
      .then(res => {
        if (res.status === 'OK') {
          obj.Data = res.results;
          obj.Status = true;
          return obj;
        } else {
          return obj;
        }
      })
  },

  getAxios: async (endpoint: string, params: object = {}) => {
    // tronLog('params', params);
    const url = `${baseUrlMap}${endpoint}${qs.stringify(params, true)}`;

    var config = {
      method: 'get',
      url: url, //the rest of your url
      secure: false //important
    };

    axios(config)
      .then(function (response) {
        console.log(JSON.stringify(response.data));
        return response;
      })
      .catch(function (error) {
        console.log(error);
      });
    // let res = await axios({
    //   baseURL: url,
    //   method: 'GET',
    //   data: params,
    //   headers: { ...HEADERS, 'Content-Type': 'application/json' },
    // })
    // return res;
    // // tronLog(url);
    // const options = {
    //   method: 'GET',
    //   headers: HEADERS,
    // };
    // const obj = new BaseResponse();
    // // tronLog(request);
    // return fetch(url, options)
    //   .then(response => {
    //     if (!response.ok) {
    //       return obj;
    //     }
    //     return response.json();
    //   })
    //   .then(res => {
    //     if (res.status === 'OK') {
    //       obj.Data = res.results;
    //       obj.Status = true;
    //       return obj;
    //     } else {
    //       return obj;
    //     }
    //   })
  }

}


export { map_server };
