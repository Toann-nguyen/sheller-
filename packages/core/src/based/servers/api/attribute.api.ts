import { server } from "../base.server";


const AttributeAPI = {
    listAttributes: (params: any) => server.get('/api/v1/attributes', params),
    detailAttribute: (id) => server.get(`/api/v1/attributes/${id}?include=options`),
    createAttribute: (params) => server.post('/api/v1/attributes', params),

    listAttributeSet: (params: any) => server.get('/api/v1/attribute-sets?include=attributes.options', params),
    detailAttributeSet: (id) => server.get(`/api/v1/attribute-sets/${id}?include=attributes.options`),
    createAttributeSet: (params) => server.post('/api/v1/attribute-sets', params),
}
export { AttributeAPI };

