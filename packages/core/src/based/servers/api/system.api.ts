import { server } from "../base.server";
import { IParamEmailTemplate } from "../params/system.param";

const SystemAPI = {
    //email template
    listEmailTemplates: (params: IParamEmailTemplate) => server.get('/api/v1/email-templates', params),

    //list core administractive all
    provinces: (params?: any) => server.get('/api/v1/provinces', params),
    listWards: (params?: any) => server.get('/api/v1/wards', params),
    listDistricts: (params?: any) => server.get('/api/v1/districts', params),

    //list core administative by id
    districs: (province_gso_id: string, params?: any) => server.get('/api/v1/districts?province_gso_id=' + province_gso_id, params),
    wards: (district_gso_id: string, params?: any) => server.get('/api/v1/wards?district_gso_id=' + district_gso_id, params),
    //time_zone
    getTimeZone: (params?: any) => server.get('/api/v1/timezones', params),

    //update core administrative by id
    updateProvince: (id: number, params?: any) => server.put(`/api/v1/provinces/${id}`, params),
    updateWard: (id: number, params?: any) => server.put(`/api/v1/wards/${id}`, params),
    updateDistrict: (id: number, params?: any) => server.put(`/api/v1/districts/${id}`, params),

    //image filter souce
    listSouceIamge: (params?: any) => server.get('/api/v1/source-images', params),
    addSourceImage: (params?: any) => server.post('/api/v1/source-images', params),

    //menu
    listMenu: () => server.get('/api/v1/menus'),
    listSytem: () => server.get('/api/v1/auth/permissions'),
    listMenuFromDomain: () => server.get('/api/v1/configurations?code=global.all-menus'),
    //
    listConfigCompany: () => server.get('/api/v1/configurations?code=global.legal-representative'),

    //fake API
    mockNations: (success, timeout = 1000) => {
        return new Promise<{ Status: boolean, data: any[] }>((resolve, reject) => {
            setTimeout(() => {
                if (success) {
                    resolve({
                        Status: true,
                        data: [
                            { id: 1, country_code: 84, country_name: "Việt Nam" },
                            { id: 2, country_code: 81, country_name: "Nhật Bản" },
                            { id: 3, country_code: 82, country_name: "Hàn Quốc" },
                            { id: 4, country_code: 62, country_name: "Indonesia" },
                            { id: 5, country_code: 886, country_name: "Taiwan" },
                        ]
                    });
                } else {
                    reject({ message: 'Error' });
                }
            }, timeout);
        });
    },

    // config sale tracking rule
    createSaleTrackingRule: (params?: any) => server.post('/api/v1/configuration/sales/tracking-rules', params),
    getSaleTrackingRule: (params?: any) => server.get('/api/v1/configuration/sales/tracking-rules', params),

    //company
    listCompany: (param) => server.get(`/api/v1/companies`, param),
    detailCompany: (id) => server.get(`/api/v1/companies/${id}`),

    getCodeByType: (param: any) => server.get(`/api/v1/codes`, param),
}

export { SystemAPI };

