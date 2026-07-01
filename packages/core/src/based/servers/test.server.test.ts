// import { testBaseUrl } from "./config";
import axios from 'axios';
import qs from 'querystringify';
import { consoleLog } from '../common/util/log';
let HEADERS: any = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': "*",
    "charset": "utf-8",
    'ngrok-skip-browser-warning': 'true',
    Authorization: `Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiMGZiZmE4NGZhY2NiYjk5YzU4YzkxYWI1ZGFkMDU3ZDJhY2Y5YThiMjdkOWJmYzQ1MGQyODFiMzE4MjgxN2NiMjc3ZWI4NjE3YzVmOWVkZTciLCJpYXQiOjE3MDYwNzEyMDUuNjQ2NzI5LCJuYmYiOjE3MDYwNzEyMDUuNjQ2NzMyLCJleHAiOjE3Mzc2OTM2MDUuNjM5ODUxLCJzdWIiOiIyIiwic2NvcGVzIjpbXX0.4LKebHo-NOwb8tnjdwLxclK9KR8Geu1mbtSza_z8V0RpTgKYZ943kiL9bTxgFt6Xk1-JkTt1eVnjiMwWwVOu4fBKtmluO6Td0H2iYs-CAXtDcpXmfWGy-ZoaC5nUd9KEJ2-cIil1ZdX0ONEXmqRl67eIi8Aowl63vfzyF-3jlCVS-lhulDpwcM6FpxRCM_tO7dGc_ijm9sx1304nxQxAlLEbkESj7Gegpi_aAq0zXm3nV81UjdrNJSaPixiHE_p9M4LdiuB1QCgPDchdNZpIwE8bAjUQr36qxVPHg-Q8ehOam7Yg_QryYItvySpj4HMFQ8KqDCNw9rWTSH7z9eX3O2NQrlrfxpthtdl4RfxArj6Z3FGCNrZytYv7YoX9Q6ljfDt73oO6MTpQXOkr8DM0aldpRSNnK2YY3U_a4wQL_ykeWJiMEZot7Fzu8G-ehGFrmFrxHWb7tbwRYuZqu1aXZ3tkJ7_in_SulK2MLPTwiSNdgZuuHfgVi-pl2MKjbkM56oXadi2ZYHVGQ3LzwjyE-Xgrl2JxYr3A2YWsHYyc5nqQExfSPpopVQFQe3RAGLRr8hLSN9MzrQPw54uoYzFqi8SIB8wCoXBMRLqsZAquAvuGvSpBzY-iDJA1NOfldlyAViq3Q4yWTQDPllDer065ZZWPVs1zoV5Vpwi4oIot_wU`,
};
export let testBaseUrl = "https://0688-222-252-11-69.ngrok-free.app";

class BaseResponse {
    Data: any = null;
    Status: boolean = false;
    Message: string = '';
    Code: any = null;
}

const createFormData = (data) => {
    let formData = new FormData();
    if (data) {
        for (const key in data) {
            if (Object.prototype.hasOwnProperty.call(data, key)) {
                const element = data[key];
                if (element)
                    formData.append(key, element);
            }
        }
        return formData
    }

    return undefined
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
        consoleLog('e', e)
        obj.Data = null;
        obj.Status = false;
        obj.Message = 'Có lỗi xảy ra';
        return obj;
    }
};

const server = {
    post: async (endpoint: string, params: object) => {
        // tronLog('params', params);
        const url = testBaseUrl + endpoint;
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
        const url = `${testBaseUrl}${endpoint}${qs.stringify(params, true)}`;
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
        consoleLog('JSON.stringify(params)', JSON.stringify(params))
        const url = testBaseUrl + endpoint;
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

    delete: async (endpoint: string, params?: any) => {
        const url = `${testBaseUrl}${endpoint}${qs.stringify(params, true)}`;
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
        const url = testBaseUrl + endpoint;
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
        const url = testBaseUrl + endpoint;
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
        const url = `${testBaseUrl}${endpoint}${qs.stringify(params, true)}`;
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
            const url = testBaseUrl + endpoint;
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
            const url = testBaseUrl + endpoint;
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

const setBaseUrl = (url) => {
    testBaseUrl = url;
}

const getApiUrl = () => testBaseUrl;
const setToken = (_token: any) => {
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

const setWarehouseIdHeader = (id: any) => {
    if (id) {
        HEADERS = {
            ...HEADERS,
            WarehouseId: id,
        };
    } else {
        HEADERS = {
            ...HEADERS,
        };
        delete HEADERS.WarehouseId;
    }
};

const setRoleHeader = (id: any) => {
    if (id) {
        HEADERS = {
            ...HEADERS,
            RoleId: id,
        };
    } else {
        HEADERS = {
            ...HEADERS,
        };
        delete HEADERS.RoleId;
    }
};

export { getApiUrl, server, setBaseUrl, setRoleHeader, setToken, setWarehouseIdHeader };

