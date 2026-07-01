import { runInAction } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { CountingUnitModel, CreateOrderWarehouseModel, ProductModel, WarehouseAPI } from "../../../based/servers";
import { INVENTORY_IMPORT_STATUS, OrderWarehouseModel, ResponseUseCase } from "../../../models";
import { useCoreStores } from "../../../stores";
import { OrderWarehouseListContextType } from "./OrderWarehouseListProvider";

export type CreateOrderWarehouseContextType = {
    data: CreateOrderWarehouseModel;
    setData: (value: CreateOrderWarehouseModel) => void;
    clearData: () => void;
    initData: () => void;
    dataDetail?: OrderWarehouseModel;
    setDataDetail: (value: OrderWarehouseModel) => void;
    onSubmitData: () => Promise<ResponseUseCase<any>>;
    isDetail?: boolean;
}
export const CreateOrderWarehouseContext = React.createContext<CreateOrderWarehouseContextType>({
    data: new CreateOrderWarehouseModel(),
    setData: (value: CreateOrderWarehouseModel) => { throw "" },
    clearData: () => { throw "" },
    initData: () => { throw "" },
    dataDetail: undefined,
    setDataDetail: (value: OrderWarehouseModel) => { throw "" },
    onSubmitData: () => new Promise(() => { }),
    isDetail: false,
});
export function useCreateOrderWarehouseContext(): CreateOrderWarehouseContextType {
    return useContext(CreateOrderWarehouseContext)
}

interface IProps {
    children: React.ReactNode;
    context: any;
}

export const CreateOrderWarehouseProvider = observer(({ children, context }: IProps) => {
    const zoomUsValue = useProviderCreateOrderWarehouseContext(context)

    return <CreateOrderWarehouseContext.Provider value={zoomUsValue}>{children}</CreateOrderWarehouseContext.Provider>
})

const useProviderCreateOrderWarehouseContext = (context): CreateOrderWarehouseContextType => {
    const { isCreate, itemUpdate, setItemUpdate } = useContext(context) as OrderWarehouseListContextType;
    const [data, setData] = useState<CreateOrderWarehouseModel>(new CreateOrderWarehouseModel())
    const [dataDetail, setDataDetail] = useState<OrderWarehouseModel>()
    const [isDetail, setIsDetail] = useState<boolean>(false)
    const { sessionStore } = useCoreStores();
    const initData = async () => {
        let resDetail = await getDetailOrder(data.id)
        if (resDetail) {
            setDataDetail(resDetail);
            data.id = resDetail.id;
            data.code = resDetail.code;
            data.created_by = resDetail?.created_by;
            data.order_by = (resDetail?.order_by && resDetail?.order_by?.id !== 0) ? resDetail?.order_by : undefined;
            data.warehouse = resDetail.warehouse;
            data.imported_at = resDetail?.import_at || moment().format('YYYY-MM-DD HH:mm:ss');
            data.created_at = resDetail?.created_at;
            data.reason = resDetail?.reason;
            data.ref_inventory_import_lists = resDetail?.ref_inventory_import_lists;
            data.linked_inventory_import_lists = resDetail?.linked_inventory_import_lists;
            data.status = resDetail?.status === INVENTORY_IMPORT_STATUS.STATUS_DRAFT ? INVENTORY_IMPORT_STATUS.STATUS_NEW : resDetail?.status;
            data.products = [];
            if (resDetail?.products?.length! > 0) {
                resDetail?.products?.map(x => {
                    let item = new ProductModel();
                    item.idItemUpdate = x?.id;
                    item.id = x?.product_id;
                    item.name = x?.name;
                    item.sku = x?.sku;
                    item.vendors = { id: x?.vendor_info.id, name: x?.vendor_info.name };
                    item.taxes = x?.taxes;
                    item.barcode = x?.barcode;
                    item.image_ids = x?.image_ids;
                    item.unit = x?.expected_qty?.map(el => {
                        let newCountingUnit = new CountingUnitModel();
                        newCountingUnit.expected_qty = el?.qty;
                        newCountingUnit.counting_unit = { id: el?.counting_unit_id, name: el?.counting_unit_name };
                        newCountingUnit.import_price = el?.price;
                        return newCountingUnit
                    })
                    item.taxes = x?.tax ? x.tax : []

                    return data.products = [...data.products, item];
                })
            }
        }
    }

    useEffect(() => {
        if (isCreate) {
            if (itemUpdate) {
                data!.id = itemUpdate?.id;
                openDetailOrder();
            } else {
                onCreateNewOrder()
            }
        } else {
            setDataDetail(undefined);
            setItemUpdate(undefined);
        }
    }, [isCreate, itemUpdate])

    const onCreateNewOrder = async () => {
        let param = {
            status: INVENTORY_IMPORT_STATUS.STATUS_DRAFT,
            warehouse: {
                id: sessionStore.warehouse_working.id,
                name: sessionStore.warehouse_working.name,
            }
        }
        let resApi = await WarehouseAPI.postPurchaseOrderLists(param);
        if (resApi.Status) {
            data!.id = resApi.Data.data.id;
            initData()
        }
    }

    const openDetailOrder = () => {
        runInAction(() => {
            initData();
        })
        setIsDetail(true);
    }

    const getDetailOrder = async (id) => {
        let res = await WarehouseAPI.getDetailPurchaseOrder(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    const clearData = () => {
        setData(new CreateOrderWarehouseModel());
        setDataDetail(undefined);
        setItemUpdate(undefined);
    }

    const getParam = async () => {
        let param = {
            order_by: {
                id: data?.order_by?.id,
                fullname: data?.order_by?.fullname,
            },
            warehouse: data?.warehouse,
            import_at: moment(data.imported_at).format('YYYY-MM-DD'),
            ref_inventory_import_lists: data?.linked_inventory_import_lists?.map(x => x.id),
            linked_inventory_import_lists: data?.linked_inventory_import_lists,
            status: data.status,
            reason: data?.reason,
            grand_total: data.totalAllProduct,
            value_total: data.totalAmount,
            tax_amount: data.totalTaxes,
            products: data.products.map(product => {
                return {
                    id: product.idItemUpdate,
                    product_id: product.id,
                    name: product.name,
                    sku: product.sku,
                    barcode: product.barcode,
                    image_ids: product.image_ids,
                    counting_units: product.unit.map(el => el.counting_unit),
                    vendor_id: product.vendors?.id,
                    vendor_info: { id: product.vendors?.id, name: product.vendors?.name },
                    expected_qty: product.unit?.map(el => {
                        return {
                            qty: el.expected_qty,
                            counting_unit_id: el.counting_unit?.id,
                            counting_unit_name: el.counting_unit?.name,
                            price: el.import_price,
                            value_total: el.total_amount
                        }
                    }),
                    tax: product.taxes?.map(el => {
                        return {
                            id: el.id,
                            name: el.name,
                            rate: el.rate,
                            value: product.total_unit * Number(el?.rate)
                        }
                    }),
                    factory_id: product.vendors?.id,
                    factory_name: product.vendors?.name,
                }
            }),
        }
        return param;
    }

    const onSubmitData = async (): Promise<ResponseUseCase<any>> => {

        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        try {
            let param = await getParam();

            if (data?.id) {
                let resApi = await WarehouseAPI.updateDetailPurchaseOrderLists(data!.id, param)
                if (resApi.Status) {
                    res.status = true;
                    res.message = resApi.Message;
                    return res;
                }
                res.message = resApi.Message;
                return res;
            }
        } catch (error) {
            console.log(error, "errror submit")
        }


        return res;
    }

    return {
        data: data,
        setData: setData,
        initData: initData,
        clearData: clearData,
        dataDetail: dataDetail,
        setDataDetail: setDataDetail,
        onSubmitData: onSubmitData,
        isDetail: isDetail,
    }
}