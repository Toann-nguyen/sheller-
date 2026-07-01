import axios, { AxiosInstance } from 'axios';
let instance;
class HttpClient {
  private apiUrl?: string;
  private accessToken?: string;
  private workplaceId?: string;
  private instance?: AxiosInstance;

  constructor() {

  }

  async init({
    apiUrl,
    accessToken,
    workplaceId,
  }: {
    apiUrl: string;
    accessToken: string;
    workplaceId: string;
  }) {
    this.apiUrl = apiUrl;
    this.accessToken = accessToken;
    this.workplaceId = workplaceId;

    this.instance = axios.create({
      headers: { Accept: 'application/json', workplaceId },
    });
    this.instance.defaults.baseURL = apiUrl;
    this.instance.interceptors.request.use((config) => {
      config.headers.Authorization = `Bearer ${accessToken}`;
      return config;
    });
  }

  async get(path: string, params: any) {
    const res = await this.instance?.get(`/${path}`, { params });
    if (res)
      return res.data.data;
    else {
      return null
    }
  }

  async post(path: string, params: any) {
    const res = await this.instance?.post(`/${path}`, params);
    if (res)
      return res.data.data;
    else {
      return null
    }
  }

  async put(path: string, params: any) {
    const res = await this.instance?.put(`/${path}`, params);
    if (res)
      return res.data.data;
    else {
      return null
    }
  }

  async del(path: string, params?: any) {
    const res = await this.instance?.delete(`/${path}`, {
      data: params
    });
    if (res)
      return res.data.data;
    else {
      return null
    }
  }

}

const omeetHttpClient = new HttpClient();
export { HttpClient, omeetHttpClient };
