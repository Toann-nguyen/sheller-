import { server } from "../base.server";


const RealEstateAPI = {
    //Dự án
    getListProject: (param) => server.get('/api/v1/prop-projects', param),
    postProject: (param) => server.post('/api/v1/prop-projects', param),
    detailProject: (id: number) => server.get('/api/v1/prop-projects/' + id),
    updateProject: (id: number, param) => server.put('/api/v1/prop-projects/' + id, param),
    deleteProject: (id: number) => server.delete('/api/v1/prop-projects/' + id),

    //Khao sat
    getListProjectSurvey: (param) => server.get('/api/v1/prop-survey-plans', param),
    postProjectSurvey: (param) => server.post('/api/v1/prop-survey-plans', param),
    detailProjectSurvey: (id: number, params) => server.get('/api/v1/prop-survey-plans/' + id, params),
    updateProjectSurvey: (id: number, param) => server.put('/api/v1/prop-survey-plans/' + id, param),
    deleteProjectSurvey: (id: number) => server.delete('/api/v1/prop-survey-plans/' + id),


    //Kết quả khảo sát
    getListProjectSurveyResult: (param) => server.get('/api/v1/prop-survey-results', param),
    postProjectSurveyResult: (param) => server.post('/api/v1/prop-survey-results', param),
    detailProjectSurveyResult: (id: number, param) => server.get('/api/v1/prop-survey-results/' + id, param),
    updateProjectSurveyResult: (id: number, param) => server.put('/api/v1/prop-survey-results/' + id, param),
    deleteProjectSurveyResult: (id: number) => server.delete('/api/v1/prop-survey-results/' + id),

    //Tầng định nghĩa
    getListPropDefinitionFloors: (param) => server.get('/api/v1/prop-definition-floors', param),
    postPropDefinitionFloors: (param) => server.post('/api/v1/prop-definition-floors', param),
    updatePropDefinitionFloors: (id: number, param) => server.put('/api/v1/prop-definition-floors/' + id, param),
    deletePropDefinitionFloors: (id: number) => server.delete('/api/v1/prop-definition-floors/' + id),

    //Đề xuất khai thác
    getListMiningApprosal: (param) => server.get('/api/v1/prop-exploitation-proposals', param),
    postMiningApprosal: (param) => server.post('/api/v1/prop-exploitation-proposals', param),
    detailMiningApprosal: (id: number) => server.get('/api/v1/prop-exploitation-proposals/' + id),
    updateMiningApprosal: (id: number, param) => server.put('/api/v1/prop-exploitation-proposals/' + id, param),
    deleteMiningApprosal: (id: number) => server.delete('/api/v1/prop-exploitation-proposals/' + id),
    cancelMiningApprosal: (id: number, params) => server.put('/api/v1/prop-exploitation-proposals/' + id + '/cancel', params),

    // Categories
    getPropProjectCategories: (param) => server.get('/api/v1/prop-project-categories', param),
    postPropProjectCategories: (param) => server.post('/api/v1/prop-project-categories', param),
    detailPropProjectCategories: (id: number) => server.get('/api/v1/prop-project-categories/' + id),
    updatePropProjectCategories: (id: number, param) => server.put('/api/v1/prop-project-categories/' + id, param),
    deletePropProjectCategories: (id: number) => server.delete('/api/v1/prop-project-categories/' + id),

    //Đơn vị phân phối
    getPropCompanyDistribution: (param) => server.get('/api/v1/prop-company-distributions', param),
    postPropCompanyDistribution: (param) => server.post('/api/v1/prop-company-distributions', param),
    detailPropCompanyDistribution: (id: number) => server.get('/api/v1/prop-company-distributions/' + id),
    updatePropCompanyDistribution: (id: number, param) => server.put('/api/v1/prop-company-distributions/' + id, param),

    //Nhà thầu thi công
    getPropCompanyContractor: (param) => server.get('/api/v1/prop-company-contractors', param),
    postPropCompanyContractor: (param) => server.post('/api/v1/prop-company-contractors', param),
    detailPropCompanyContractor: (id: number) => server.get('/api/v1/prop-company-contractors/' + id),
    updatePropCompanyContractor: (id: number, param) => server.put('/api/v1/prop-company-contractors/' + id, param),

    //Đơn vị tư vấn giám sát
    getPropCompanySupervision: (param) => server.get('/api/v1/prop-company-supervision-consultings', param),
    postPropCompanySupervision: (param) => server.post('/api/v1/prop-company-supervision-consultings', param),
    deletePropCompanySupervision: (id: number) => server.delete('/api/v1/prop-company-supervision-consultings/' + id),
    updatePropCompanySupervision: (id: number, param) => server.put('/api/v1/prop-company-supervision-consultings/' + id, param),

    //Đơn vị thiết kế công trình
    getPropCompanyConstructionDesign: (param) => server.get('/api/v1/prop-company-construction-designs', param),
    postPropCompanyConstructionDesign: (param) => server.post('/api/v1/prop-company-construction-designs', param),
    deletePropCompanyConstructionDesign: (id: number) => server.delete('/api/v1/prop-company-construction-designs/' + id),
    updatePropCompanyConstructionDesign: (id: number, param) => server.put('/api/v1/prop-company-construction-designs/' + id, param),

    //Đơn vị thiết kế cảnh quan
    getPropCompanyLandscapeDesign: (param) => server.get('/api/v1/prop-company-landscape-designs', param),
    postPropCompanyLandscapeDesign: (param) => server.post('/api/v1/prop-company-landscape-designs', param),
    deletePropCompanyLandscapeDesign: (id: number) => server.delete('/api/v1/prop-company-landscape-designs/' + id),
    updatePropCompanyLandscapeDesign: (id: number, param) => server.put('/api/v1/prop-company-landscape-designs/' + id, param),

    //Đơn vị bảo trợ tài chính
    getPropCompanyFinancialSupport: (param) => server.get('/api/v1/prop-company-financial-supports', param),
    postPropCompanyFinancialSupport: (param) => server.post('/api/v1/prop-company-financial-supports', param),
    deletePropCompanyFinancialSupport: (id: number) => server.delete('/api/v1/prop-company-financial-supports/' + id),
    updatePropCompanyFinancialSupport: (id: number, param) => server.put('/api/v1/prop-company-financial-supports/' + id, param),

    //Đơn vị quản lý tòa nhà
    getPropCompanyBuildingManagement: (param) => server.get('/api/v1/prop-company-building-managements', param),
    postPropCompanyBuildingManagement: (param) => server.post('/api/v1/prop-company-building-managements', param),
    deletePropCompanyBuildingManagement: (id: number) => server.delete('/api/v1/prop-company-building-managements/' + id),
    updatePropCompanyBuildingManagement: (id: number, param) => server.put('/api/v1/prop-company-building-managements/' + id, param),

    // Chủ đầu tư
    getPropCompanyInvestor: (param) => server.get('/api/v1/prop-company-investors', param),
    postPropCompanyInvestor: (param) => server.post('/api/v1/prop-company-investors', param),
    deletePropCompanyInvestor: (id: number) => server.delete('/api/v1/prop-company-investors/' + id),
    updatePropCompanyInvestor: (id: number, param) => server.put('/api/v1/prop-company-investors/' + id, param),

    //Đơn vị phân phối và quản lý
    getPropCompanyDistributionManagement: (param) => server.get('/api/v1/prop-company-distribution-managements', param),
    postPropCompanyDistributionManagement: (param) => server.post('/api/v1/prop-company-distribution-managements', param),
    deletePropCompanyDistributionManagement: (id: number) => server.delete('/api/v1/prop-company-distribution-managements/' + id),
    updatePropCompanyDistributionManagement: (id: number, param) => server.put('/api/v1/prop-company-distribution-managements/' + id, param),

    // Đơn vị phát triển
    getPropCompanyDevelopment: (param) => server.get('/api/v1/prop-company-developments', param),
    postPropCompanyDevelopment: (param) => server.post('/api/v1/prop-company-developments', param),
    deletePropCompanyDevelopment: (id: number) => server.delete('/api/v1/prop-company-developments/' + id),
    updatePropCompanyDevelopment: (id: number, param) => server.put('/api/v1/prop-company-developments/' + id, param),


    // Đơn vị tư vấn quy hoạch
    getPropCompanyPlanningConsulting: (param) => server.get('/api/v1/prop-company-planning-consultings', param),
    postPropCompanyPlanningConsulting: (param) => server.post('/api/v1/prop-company-planning-consultings', param),
    deletePropCompanyPlanningConsulting: (id: number) => server.delete('/api/v1/prop-company-planning-consultings/' + id),
    updatePropCompanyPlanningConsulting: (id: number, param) => server.put('/api/v1/prop-company-planning-consultings/' + id, param),

    // phê duyệt đề xuất khai thác
    rejectExploidationProposal: (id: number, params?: any) => server.put('/api/v1/prop-exploitation-proposals/' + id + '/cancel', params),
    updateExploidationProposal: (id: number, params?: any) => server.put('/api/v1/prop-exploitation-proposals/' + id + '/approve', params),
    resendApprovalExploidationProposal: (id: number, params?: any) => server.put('/api/v1/prop-exploitation-proposals/' + id + '/approval-request', params),
    //Danh sách người phụ trách
    getPropProjectCareUsers: (idProject: number, param) => server.get(`/api/v1/prop-projects/${idProject}/care-user-histories`, param),
    //Thêm người phụ trách
    updatePropProjectCareUsers: (idProject: number, param) => server.put(`/api/v1/prop-projects/${idProject}/add-manager`, param),
    //Thu hồi người phụ trách
    revokePropProjectCareUsers: (idProject: number, param) => server.put(`/api/v1/prop-projects/${idProject}/revoke-manager`, param),

    //Danh sách tiện ích
    getPropProjectUtilities: (param) => server.get(`/api/v1/prop-utilities`, param),
    // Danh sách dịch vụ
    getPropProjectServices: (param) => server.get(`/api/v1/prop-services`, param),
    // Danh sách giới hạn
    getPropProjectLimits: (param) => server.get(`/api/v1/prop-restrictions`, param),
    // Danh sách hạng phòng
    getPropRoomClasses: (param) => server.get(`/api/v1/prop-room-classes`, param),
    // Danh sách loại phòng
    getPropRoomTypes: (param) => server.get(`/api/v1/prop-room-types`, param),
    // Danh sách nội thất phòng 
    getPropRoomFurnitures: (param) => server.get(`/api/v1/prop-furnitures`, param),

}
export { RealEstateAPI };

