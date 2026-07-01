import { gateway_server } from "../gateway.server";


const AuthenAPI = {
    register: (params: object) => gateway_server.post("/api/register/admin", params),
    questionBusiness: (param: object) => gateway_server.get("/api/v1/survey-question", param),
    getProfile: (code_tax: string) => gateway_server.get("/api/v1/admin-company-profile?tax_code=" + code_tax),
    postQuestion: (param: object) => gateway_server.post("/api/v1/update-tenant-info", param),
    getTax: (param: any) => gateway_server.get("/api/v1/company-tax-code?tax_code=" + param),
    getTags: () => gateway_server.get("/api/v1/survey-question"),
    postTags: (param: object) => gateway_server.post("/api/v1/tags", param),
    postTypeBusiness: (param: object) => gateway_server.put("/api/v1/tenant", param),
    postTenant: (param: object) => gateway_server.post("/api/v1/admin-company", param),
    login: (param: object) => gateway_server.post("/api/login", param),
};

export { AuthenAPI };

