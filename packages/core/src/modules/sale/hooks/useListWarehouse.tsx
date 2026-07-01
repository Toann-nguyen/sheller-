import { ListWarehouseContext, useWarehouseContext } from "../contexts";

export const useListOWarehouseContext = () => {
    const { listWarehouseContext } = useWarehouseContext();
    return listWarehouseContext as ListWarehouseContext;
}