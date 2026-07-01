import { server } from "../base.server";

const DistributionAPI = {
    getListDistribution: (params?: any) => server.get("/api/v1/prop-company-distributions", params),
    postDistribution: (params?: any) => server.post("/api/v1/prop-company-distributions", params),
    updateDistribution: (params?: any) => server.put(`/api/v1/prop-company-distributions`, params),
    deleteDistribution: (params?: any) => server.delete("/api/v1/prop-company-distributions", params),
}

export { DistributionAPI };

