import { server } from "../base.server";


export const TaskAPI = {
    //task
    getTasks: (param) => server.get('/api/v1/tasks', param),
    detailTask: (id) => server.get('/api/v1/tasks/' + id),
    updateTask: (param) => server.put("/api/v1/tasks/" + param.id, param),
    deleteTask: (id) => server.delete("/api/v1/tasks/" + id),
    addTask: (param) => server.post('/api/v1/tasks', param),
    duplicateTask: (id) => server.post('/api/v1/tasks/' + id + "/copy", {}),
    getPathTask: (id) => server.get(`/api/v1/tasks/${id}/parents`),
    updateOrderTask: (id, param) => server.put(`/api/v1/tasks/${id}/sort-order`, param),

    //project
    projects: () => server.get('/api/v1/projects'),
    addProject: (param) => server.post('/api/v1/projects', param),

    //category
    categories: (param) => server.get('/api/v1/tasks/categories', param),
    addCategory: (param) => server.post('/api/v1/tasks/categories', param),
    updateCategory: (param) => server.put("/api/v1/tasks/categories/" + param.id, param),
    deleteCategory: (id, type) => server.delete("/api/v1/tasks/categories/" + id + "/type/" + type),
    updateOrderTaskCate: (id, param) => server.put(`/api/v1/tasks/categories/${id}/sort-order`, param),

    //comment
    getComments: (id) => server.get(`/api/v1/tasks/${id}/comments`),
    addComment: (param) => server.post(`/api/v1/tasks/comments`, param),
    updateComment: (param) => server.put(`/api/v1/tasks/comments/${param.id}`, param),
    deleteComment: (id) => server.delete(`/api/v1/tasks/comments/${id}`),

    //priority
    priorities: () => server.get('/api/v1/tasks/priorities'),
    addPriority: (param) => server.post('/api/v1/tasks/priorities', param),
    updateMultiPriority: (param) => server.post('/api/v1/tasks/update-multiple-priorities', param),
    updatePriority: (param) => server.put("/api/v1/tasks/priorities/" + param.id, param),
    deletePriority: (id) => server.delete("/api/v1/tasks/priorities/" + id),

    //status
    statuses: () => server.get('/api/v1/tasks/statuses'),
    addStatus: (param) => server.post('/api/v1/tasks/statuses', param),
    updateStatus: (param) => server.put("/api/v1/tasks/statuses/" + param.id, param),
    deleteStatus: (id) => server.delete("/api/v1/tasks/statuses/" + id),
    updateMultiStatus: (param) => server.post('/api/v1/tasks/update-multiple-statuses', param),

}
