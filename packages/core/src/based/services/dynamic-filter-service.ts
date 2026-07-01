
import qs from 'querystringify';
import { useCoreStores } from "../../stores";

class BaseResponse {
    Data: any = null;
    Status: boolean = false;
    Message: string = '';
    Code: any = null;
}


export interface DynamicFilterClientType {
    setToken: (token: string) => {}
    post: (apiURL: string, params?: object) => Promise<BaseResponse>
    get: (apiURL: string, params?: object) => Promise<BaseResponse>
}

export class DynamicFilterService {
    HEADERS: any = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': "*",
        "charset": "utf-8",

    };
    token: string = ""

    constructor() {
    }

    setToken(token?: string) {
        if (token) {
            this.HEADERS = {
                ...this.HEADERS,
                Authorization: `Bearer ${token}`,
            };
        }
    }

    private async onResponse(request, result) {
        const { sessionStore } = useCoreStores()
        const obj = new BaseResponse();
        try {
            const body = await result.json();
            if (result.status === 401) {
                sessionStore.logout();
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

    async post(apiURL: string, params: object) {
        const url = apiURL
        const options = {
            method: 'POST',
            body: JSON.stringify(params),
            headers: this.HEADERS,
        };
        const request = {
            url,
            options,
        };
        return fetch(url, options).then((result) => this.onResponse(request, result));
    }

    async get(apiURL: string, params: object = {}) {
        const url = `${apiURL}${qs.stringify(params, true)}`;
        const options = {
            method: 'GET',
            headers: this.HEADERS,
        };
        const request = {
            url,
            options,
        };
        return fetch(url, options).then((result) => this.onResponse(request, result));
    }


    //     post: async (endpoint: string, params: object) => {
    //       // tronLog('params', params);
    //       // consoleLog('baseUrl111', baseUrl)
    //       const url = baseUrl + endpoint;
    //       const options = {
    //         method: 'POST',
    //         body: JSON.stringify(params),
    //         headers: HEADERS,
    //       };
    //       const request = {
    //         url,
    //         options,
    //       };
    //       // tronLog(request);
    //       return fetch(url, options).then((result) => onResponse(request, result));
    //     },

    //     get: async (endpoint: string, params: object = {}) => {
    //       // tronLog('params', params);
    //       const url = `${baseUrl}${endpoint}${qs.stringify(params, true)}`;
    //       // tronLog(url);
    //       const options = {
    //         method: 'GET',
    //         headers: HEADERS,
    //       };
    //       const request = {
    //         url,
    //         options,
    //       };
    //       // tronLog(request);
    //       return fetch(url, options).then((result) => onResponse(request, result));
    //     },

    //     put: async (endpoint: string, params: object) => {
    //       // consoleLog('JSON.stringify(params)', JSON.stringify(params))
    //       const url = baseUrl + endpoint;
    //       const options = {
    //         method: 'PUT',
    //         headers: HEADERS,
    //         body: JSON.stringify(params),
    //       };
    //       const request = {
    //         url,
    //         options,
    //       };
    //       return fetch(url, options).then((result) => onResponse(request, result));
    //     },

    //     delete: async (endpoint: string, params?: any) => {
    //       const url = `${baseUrl}${endpoint}${qs.stringify(params, true)}`;
    //       const options = {
    //         method: 'DELETE',
    //         headers: HEADERS,
    //       };
    //       const request = {
    //         url,
    //         options,
    //       };
    //       return fetch(url, options).then((result) => onResponse(request, result));
    //     },

    //     deleteBodyParam: async (endpoint: string, params?: object) => {
    //       const url = baseUrl + endpoint;
    //       const options = {
    //         method: 'DELETE',
    //         body: JSON.stringify(params),
    //         headers: HEADERS,
    //       };
    //       const request = {
    //         url,
    //         options,
    //       };
    //       return fetch(url, options).then((result) => onResponse(request, result));
    //     },

    //     patch: async (endpoint: string, params?: object) => {
    //       const url = baseUrl + endpoint;
    //       const options = {
    //         method: 'PATCH',
    //         headers: HEADERS,
    //         body: JSON.stringify(params),
    //       };
    //       const request = {
    //         url,
    //         options,
    //       };
    //       return fetch(url, options).then((result) => onResponse(request, result));
    //     },

    //     refresh: async (endpoint: string, params: object = {}) => {
    //       const url = `${baseUrl}${endpoint}${qs.stringify(params, true)}`;
    //       const options = {
    //         method: 'GET',
    //         headers: HEADERS,
    //       };
    //       const request = {
    //         url,
    //         options,
    //       };
    //       return fetch(url, options).then((result) => onResponse(request, result));
    //     },

    //     multipartPost: async (endpoint: string, params: object) => {
    //       try {
    //         const url = baseUrl + endpoint;
    //         // const options = {
    //         //   method: 'POST',
    //         //   body: createFormData(params),
    //         //   headers: { ...HEADERS, 'Content-Type': 'multipart/form-data;boundary=abc' },
    //         // };
    //         // console.log('ủlll', url)

    //         // console.log('dataaaa', data)
    //         let res = await axios({
    //           baseURL: url,
    //           method: 'POST',
    //           data: params,
    //           headers: { ...HEADERS, 'Content-Type': 'multipart/form-data' },
    //         })
    //         // console.log('ressss', res)
    //         return onResponseAxios(null, res);
    //       } catch (e: any) {
    //         return onResponseAxios(null, e?.response);
    //       }
    //       // return fetch(url).then((result) => onResponse(request, result));
    //     },

    //     multipartPut: async (endpoint: string, params: object) => {
    //       try {
    //         const url = baseUrl + endpoint;
    //         // const options = {
    //         //   method: 'POST',
    //         //   body: createFormData(params),
    //         //   headers: { ...HEADERS, 'Content-Type': 'multipart/form-data;boundary=abc' },
    //         // };
    //         // console.log('ủlll', url)

    //         // console.log('dataaaa', data)
    //         let res = await axios({
    //           baseURL: url,
    //           method: 'PUT',
    //           data: params,
    //           headers: { ...HEADERS, 'Content-Type': 'multipart/form-data' },
    //         })
    //         // console.log('ressss', res)
    //         return onResponseAxios(null, res);
    //       } catch (e: any) {
    //         return onResponseAxios(null, e?.response);
    //       }
    //       // return fetch(url).then((result) => onResponse(request, result));
    //     },

    //     binary: async (URL: string, file: object) => {
    //       try {
    //         const url = URL;
    //         const options: object = {
    //           method: 'PUT',
    //           body: file,
    //           headers: { 'Content-Type': 'application/binary' },
    //         };
    //         await fetch(url, options);

    //         return true;
    //       } catch (e) {
    //         console.log(e);
    //         return false;
    //       }
    //     },
    //   };


}
