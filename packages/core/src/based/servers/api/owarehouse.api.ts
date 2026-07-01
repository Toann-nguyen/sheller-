import { WarehouseModelCreate } from "../../../models";
import { server } from "../base.server";

const OWarehouseAPI = {
    getWarehouses: (page: number, page_size: number) => server.get(`/api/v1/owarehouses?page=${page}&care_for_type=${page_size}`),
    addWarehouse: (param: WarehouseModelCreate) => server.post('/api/v1/owarehouses', param)
}
export { OWarehouseAPI };
