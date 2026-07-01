import { observer } from "mobx-react";
import React, { useMemo, useState } from "react";
import { IOrderDetailV3, IOrderHandOver, IOrderReject, IOrderRevoke, IOrderV3, OrderAPI, WarehouseAPI } from "../../../based/servers";
import { ResponseUseCase } from "../../../models";
import { QuantityProductDetail, QuantityProductWarehouseModel } from "../../../models/quantity-product-warehouse-model";
import { ListWarehousesUseCase } from "../usecase";

interface IProps {
  children: React.ReactNode
  items?: IOrderDetailV3[] | IOrderV3[]
};

export class ListWareHouseAssignOrderModalType {
  listData!: QuantityProductWarehouseModel[];
  onHandOverOrder!: (order_ids: number[], warehouse_id: number) => Promise<ResponseUseCase<any>>;
  onRevokeOrder!: (param: IOrderRevoke) => Promise<ResponseUseCase<any>>;
  onDenyOrder!: (param: IOrderReject) => Promise<void>;
  loading!: boolean;
}

export const ListWareHousesModalContext = React.createContext<ListWareHouseAssignOrderModalType | null>(null)
export const ListWareHouseModalProvider = observer(({ children, items }: IProps) => {
  const [listData, setListData] = useState<QuantityProductWarehouseModel[]>([]);
  const [loading, setLoading] = useState(true);
  // const {onRefresh} = useContext(context) as SaleOrdersContextType;
  const getListOrder = async (warehouses) => {
    let products: number[] = [];
    items?.forEach((item) => {
      item.sales_order_items?.forEach(element => {
        if (element.product_id && !products.includes(element.product_id)) {
          products.push(element.product_id);
        }
      });

    })
    let res = await WarehouseAPI.getProductsQuantity(products.join(','), warehouses.map(x => x.id).join(","));
    if (res.Status) {
      let data: QuantityProductWarehouseModel[] = [];
      warehouses.forEach(w => {
        let model: QuantityProductWarehouseModel = new QuantityProductWarehouseModel();
        model.warehouse_id = w.id;
        model.warehouse_info = w;
        let productQty: QuantityProductDetail[] = [];
        items?.forEach(order => {
          order.sales_order_items?.forEach(product => {
            let temp: QuantityProductDetail = new QuantityProductDetail();
            let dataProduct = res.Data.data.find(x => String(x.product_id) === String(product.product_id));
            let dataProductInWarehouse = dataProduct?.qty.find(x => String(x.warehouse_id) === String(w.id));
            temp.productId = product.product_id;
            temp.available = dataProductInWarehouse?.qty_detail?.available;
            temp.saleable = dataProductInWarehouse?.qty_detail?.saleable;
            temp.up_coming = dataProductInWarehouse?.qty_detail?.up_coming;
            productQty.push(temp);
          });
        });
        model.qty_detail = productQty;
        data.push(model);
      });
      setListData(data);
      setLoading(false);
    }
  }

  const getListWareHouse = async () => {
    const uc = new ListWarehousesUseCase()
    let data = await uc.fetchInternal({ is_active: 1 }, 0, 100);
    await getListOrder(data.list);


  }
  useMemo(async () => {
    await getListWareHouse();
  }, [])

  const onHandOverOrder = async (order_ids: number[], warehouse_id: number): Promise<any> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }
    let handOverObj: IOrderHandOver = {
      order_ids: order_ids,
      warehouse_id: warehouse_id
    }
    let param = {
      data: [handOverObj]
    }
    let resApi = await OrderAPI.handOverOrder(param);
    if (resApi.Status) {
      res.status = true;
      res.message = resApi.Message;
      return res;
    }
    res.message = resApi.Message;
    return res;
  }


  const onRevokeOrder = async (param: IOrderRevoke): Promise<any> => {
    let res = {
      status: false,
      data: undefined,
      message: "",
    }
    let resApi = await OrderAPI.revokeOrder(param);
    if (resApi.Status) {
      res.status = true;
      res.message = resApi.Message;
      return res;
    }
    res.message = resApi.Message;
    return res;
  }

  const onDenyOrder = async (param: IOrderReject): Promise<any> => {
    let res = {
      status: false,
      data: undefined,
      message: "",
    }
    let resApi = await OrderAPI.denyOrder(param);
    if (resApi.Status) {
      res.status = true;
      res.message = resApi.Message;
      return res;
    }
    res.message = resApi.Message;
    return res;
  }


  return <ListWareHousesModalContext.Provider value={{
    listData,
    onHandOverOrder,
    onRevokeOrder,
    onDenyOrder,
    loading
  }}>
    {children}
  </ListWareHousesModalContext.Provider>
})