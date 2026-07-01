import { server } from "../base.server";

const KPI_API = {
    //user sale
    getAllocateKPIForSale: (params) => server.get("/api/v1/users/sale", params),
    getResultKPIForSale: (id: number) => server.get("/api/v1/kpi-sales/current-kpi/user/" + id),
    updateAllocateKPIForSale: (params) => server.post("/api/v1/kpi-sales", params),
    updateLevelKPIForSale: (params) => server.post("/api/v1/kpi-sales/sale-level", params),
    getRevenueKPIForSale: (id) => server.get(`/api/v1/kpi-sales/revenue/user/${id}?type=month`),
    getKPIFormUser: (id) => server.get(`/api/v1/kpi-sales/user/${id}`),

    //list kpi
    getKPIs: (params?: any) => server.get("/api/v1/kpi-sales/kpis", params),
    getKPI: (id: number) => server.get("/api/v1/kpi-sales/kpis/" + id),
    addKPI: (params) => server.post("/api/v1/kpi-sales/kpis", params),
    updateKPI: (id, params) => server.put("/api/v1/kpi-sales/kpis/" + id, params),
    updateStatusKPI: (id, params) => server.put("/api/v1/kpi-sales/kpis/" + id + "/status", params),

    //level kpi revenue
    getLevelsKPIs: (params?: any) => server.get("/api/v1/kpi-sales/levels", params),
    getLevelRevenueKPIs: (params?: any) => server.get("/api/v1/kpi-sales/levels/revenue", params),
    addLevelKPI: (params) => server.post("/api/v1/kpi-sales/levels", params),
    updateLevelKPI: (id, params) => server.put("/api/v1/kpi-sales/levels/" + id, params),
    deleteLevelKPI: (id) => server.delete("/api/v1/kpi-sales/levels/" + id),

    //revenue target level
    getRevenueTargetLevel: (params?: any) => server.get("/api/v1/kpi-sales/target-marks", params),
    addRevenueTargetLevel: (params) => server.post("/api/v1/kpi-sales/target-marks", params),
    updateRevenueTargetLevel: (id, params) => server.put("/api/v1/kpi-sales/target-marks/" + id, params),
    deleteRevenueTargetLevel: (id) => server.delete("/api/v1/kpi-sales/target-marks/" + id),

    //criterias
    getCriterias: (params?: any) => server.get("/api/v1/kpi-sales/criterias", params),
    addCriteria: (params) => server.post("/api/v1/kpi-sales/criterias", params),
    updateCriteria: (id, params) => server.put("/api/v1/kpi-sales/criterias/" + id, params),
    deleteCriteria: (id) => server.delete("/api/v1/kpi-sales/criterias/" + id),

    //group kpi
    getGroupKPIs: (params?: any) => server.get("/api/v1/kpi-sales/groups", params),
    addGroupKPI: (params) => server.post("/api/v1/kpi-sales/groups", params),
    updateGroupKPI: (id, params) => server.put("/api/v1/kpi-sales/groups/" + id, params),
    closeGroupKPI: (id) => server.put(`/api/v1/kpi-sales/groups/${id}/disband`, {}),
    updateLeaderGroup: (id, params) => server.put(`/api/v1/kpi-sales/groups/${id}/update-leader`, params),
    leaveMultiUserGroup: (params) => server.put(`/api/v1/kpi-sales/groups/leave`, params),
    addMultiUserGroup: (id, params) => server.put(`/api/v1/kpi-sales/groups/${id}/join`, params),
    getGroupWithKPIs: (params?: any) => server.get("/api/v1/kpi-sales/groups/date-range", params),
    getGroupKPIsWithRange: (params?: any) => server.get("/api/v1/kpi-sales/groups/date-range", params),

    //follow kpi
    getFollowPersonalKPIs: (id, params?: any) => server.get("/api/v1/kpi-sales/tracking-personal/" + id, params),
    getFollowGroupKPIs: (id, params?: any) => server.get("/api/v1/kpi-sales/tracking-group/" + id, params),

}

export { KPI_API };

