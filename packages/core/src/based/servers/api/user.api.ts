import { server } from "../base.server";


const UserAPI = {
    getProfile: () => server.get('/api/v1/users/me?include=roles,call_accounts'),
    getAll: () => server.get('/api/v1/users/V2'),
    getUser: (params?) => server.get('/api/v1/users/V2', params),
    getDetailUser: (id) => server.get(`/api/v1/users/${id}?include=roles`),
    updateProfile: (params) => server.multipartPost('/api/v1/users/' + params.id, params),
    updatePasssword: (id, params) => server.multipartPost('/api/v1/users/' + id + '/update-password', params),
    updatePassswordV2: (id, params) => server.post('/api/v1/users/' + id + '/update-password', params),
    addNew: (params) => server.multipartPost('/api/v1/users', params),
    updateDetailUser: (id, params) => server.multipartPost(`/api/v1/users/${id}`, params),

    //  manage role
    listRole: (params?: any) => server.get('/api/v1/auth/roles', { ...params, include: 'permissions' }),
    getRole: (id: number) => server.get('/api/v1/auth/roles/' + id),
    addRole: (params: any) => server.post('/api/v1/auth/roles', params),
    updateRole: (params: any, id: number) => server.put('/api/v1/auth/roles/' + id, params),
    deleteRole: (id: number | string) => server.delete('/api/v1/auth/roles/' + id),
    roleIds: () => server.get('/api/v1/auth/role-ids'),
}
export { UserAPI };

