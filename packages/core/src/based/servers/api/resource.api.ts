import { server } from "../base.server";
import { ICreatePrepare } from "./resource.param";


const ResourceAPI = {
    uploadFile: (param) => server.multipartPost('/api/v1/resources', param),
    prepare: (param: ICreatePrepare) => server.post("/api/v1/resources/prepare", param),
    get: (id: string | number) => server.get("/api/v1/resources/view/" + id),

}
export { ResourceAPI };

