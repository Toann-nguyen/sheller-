import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { WarehouseAPI } from "../../../based/servers";
import { CreateTransferModel, ITranderProduct, PackageModelExtend } from "../../../based/servers/params/transfer.param";
import { TRANSFER_TYPE } from "../../../models";

interface IProp {
    children?: React.ReactNode;
    id: any
}

export type DetailTransferContextType = {
    detail: CreateTransferModel;
}

export const DetailTransferContext = createContext<any>(
    {
        detail: new CreateTransferModel(),
    }

)

export function useDetailTransferContext(): DetailTransferContextType {
    return useContext(DetailTransferContext)
}

export const DetailTransferContextProvider = observer(({ children, id }: IProp) => {
    const zoomUsValue = useProviderDetailTransferContext(id)

    return <DetailTransferContext.Provider value={zoomUsValue}>{children}</DetailTransferContext.Provider>
})

export const useProviderDetailTransferContext = (id): DetailTransferContextType => {
    const [data, setData] = useState<CreateTransferModel>(new CreateTransferModel())
    const getDetailTransfer = async (id) => {
        let res = await WarehouseAPI.getTransferBillDetail(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    const initData = async () => {
        let resDetail = await getDetailTransfer(id)
        if (resDetail) {
            data.id = resDetail.id
            data.code = resDetail.code
            data.status = resDetail.status;
            data.to_warehouse = resDetail.to_warehouse
            data.created_by = resDetail.created_by
            data.receive_by = resDetail.receive_by
            data.from_warehouse = resDetail.from_warehouse;
            data.storekeeper = resDetail.storekeeper;
            data.status_title = resDetail.status_title
            data.transfer_date = resDetail.transfer_date || moment().format("YYYY-MM-DD HH:mm:ss");
            data.created_at = resDetail.created_at;
            if (resDetail.reason_type)
                data.reason_type = resDetail.reason_type;
            else
                data.reason_type = TRANSFER_TYPE.PRODUCT;
            if (resDetail.reason_type === TRANSFER_TYPE.PRODUCT) {
                data.items = []
                if (resDetail.items.length > 0) {
                    resDetail?.items?.map(product => {
                        let newProduct = new ITranderProduct()
                        newProduct.idUpdate = product?.id
                        newProduct.name = product.name
                        newProduct.sku = product.sku
                        newProduct.barcode = product.barcode
                        newProduct.id = product.product_id
                        // newProduct.counting_unit_id = product.counting_unit?.id
                        // newProduct.counting_unit_name = product.counting_unit?.name
                        newProduct.expected_qty = product.expected_qty
                        return data.items = [...data.items, newProduct];
                    })
                }
            }
            if (resDetail.reason_type === TRANSFER_TYPE.PACKAGE) {
                data.packages = []
                if (resDetail.items.length > 0) {
                    resDetail?.items?.map(item => {
                        let newProduct = new PackageModelExtend()
                        newProduct.idUpdate = item?.id;
                        newProduct.code = item.code;
                        newProduct.package_id = item.package_id;
                        newProduct.order_id = item.order_id;
                        newProduct.order_info = item.order_info
                        newProduct.package_info = item.package_info
                        return data.packages = [...data.packages, newProduct];
                    })
                }
            }
        }
    }
    useEffect(() => {
        initData()
    }, [id])

    return {
        detail: data

    }
}