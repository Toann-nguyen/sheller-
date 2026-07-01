import { CreateWarehouseTemplateContext, useWarehouseContext } from "../contexts";

export const useCreateOWarehouse = () => {
    const { createWarehouseContext } = useWarehouseContext();
    return createWarehouseContext as CreateWarehouseTemplateContext;
}