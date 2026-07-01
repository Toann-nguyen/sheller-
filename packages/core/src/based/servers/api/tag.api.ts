import { server } from "../base.server";

const TagAPI = {
    list: (params: any) => server.get('/api/v1/tags', params),
    delete: (id: number | string | undefined) => server.delete('/api/v1/tags/' + id),
    create: (params: any) => server.post('/api/v1/tags', params),
    update: (id, param: any) => server.put(`/api/v1/tags/${id}`, param)// fecth api
}
export { TagAPI };

