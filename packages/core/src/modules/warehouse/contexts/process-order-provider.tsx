
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusWarehouseProcessOrderList } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { IOrderV3, OBJECT_EXPORT_TYPE, OrderAPI, SaleOrderApproveScreenStatus, WAREHOUSE_PROCESSING_STATE } from '../../../based/servers';
import { CoreAdministrativeUnitModel, IPOS, IUser, ORDER_TYPE } from '../../../models';
import { DataAcceptOrderInWarehouseModel, useManagementProcessOrderContext } from '../../order';
import { WarehouseProcesingOrderUsecase } from '../usecase';

export class WarehouseProcessOrderFilterType extends IContextFilter {
  @observable lead_id?: number;
  @observable status?: string = undefined;
  @observable include?: string = "sales_order_items";
  @observable warehouse_processing_state?: WAREHOUSE_PROCESSING_STATE | string = undefined
  @observable sort: string = '-' + StatusWarehouseProcessOrderList.created_at;
  @observable type: ORDER_TYPE[] = [
    ORDER_TYPE.TYPE_POS,
    ORDER_TYPE.TYPE_TELESALES,
  ];
  @observable approval_status = SaleOrderApproveScreenStatus.APPROVED
  @observable users_created?: IUser[] = [];
  @observable created_by_id?: string = undefined;
  @observable object_export_ids?: string = undefined
  @observable object_export_info?: IPOS[] = []
  @observable object_export_type?: OBJECT_EXPORT_TYPE = undefined;
  constructor() {
    super();
    makeObservable(this);
  }
};

export class WarehouseSaleOrdersContextType extends IBaseContextType<IOrderV3, WarehouseProcessOrderFilterType> {
  @observable provinceSelectted?: CoreAdministrativeUnitModel = undefined
  setProvince!: (item) => void
  updateActionOrder!: (ids: number[]) => Promise<any>;
  handleReceiptionOrder!: (item: IOrderV3) => Promise<any>;

  constructor() {
    super()
    makeObservable(this)
  }
};

export const WarehouseSaleOrdersContext = React.createContext<WarehouseSaleOrdersContextType | null>(null);


export function useWarehouseSaleOrderContext(): WarehouseSaleOrdersContextType {
  return React.useContext(WarehouseSaleOrdersContext) as WarehouseSaleOrdersContextType
}

interface IProviderProps {
  children: React.ReactNode,
  lead_id?: number;
  warehouse_processing_state: WAREHOUSE_PROCESSING_STATE;
}

const WarehouseProcessOrderProvider = observer(({ children, lead_id, warehouse_processing_state }: IProviderProps) => {
  const context = useBaseContextProvider<WarehouseProcessOrderFilterType, IOrderV3>(new WarehouseProcessOrderFilterType(), request);
  const { filter } = useManagementProcessOrderContext();
  const [provinceSelectted, setProvince] = React.useState(undefined)
  const [dataOrder, setDataOrder] = React.useState<DataAcceptOrderInWarehouseModel>(new DataAcceptOrderInWarehouseModel())
  React.useMemo(() => {
    if (lead_id)
      context.filter!.lead_id = lead_id;
    context.onRefresh();
  }, [])

  React.useEffect(() => {
    context.onRefresh();
  }, [filter?.end, filter?.start, filter!.typeFilter])

  async function request(filterParam: WarehouseProcessOrderFilterType, index: number, pageSize: number): Promise<{ count: number, list: IOrderV3[], offset: number }> {
    if (lead_id)
      filterParam.lead_id = lead_id;
    if (warehouse_processing_state === WAREHOUSE_PROCESSING_STATE.ALL) {
      filterParam.warehouse_processing_state = [WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_ACCEPTED
        , WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_DONE,
      WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_REJECTED,
      WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_REVOKED,
      WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_WAITING].join(',');
    } else {
      filterParam.warehouse_processing_state = warehouse_processing_state;
    }
    if (filter?.typeFilter) {
      filterParam[filter?.typeFilter!] = `${filter!.start}${','}${filter!.end}`
    }
    const uc = new WarehouseProcesingOrderUsecase();
    return await uc.fetchInternalV3({
      ...filterParam,
      // is_skip_warehouse: true,
      type: filterParam.type.join(","),
    }, index, pageSize);
  }

  const updateActionOrder = async (ids: number[]): Promise<any> => {
    try {
      let res = {
        status: false,
        data: undefined,
        message: "",
      }
      let params = {
        order_ids: [...ids],
        warehouse_action: dataOrder.warehouse_action,
        payment_action: dataOrder.payment_action,
        shipping_action: dataOrder.shipping_action
      }


      let resApi = await OrderAPI.acceptOrderInWarehouse(params);
      if (resApi.Status) {
        res.status = true;
        res.message = resApi.Message;
        return res;
      }
      res.message = resApi.Message;
      return res;
    } catch (e) {
      console.log(e);

    }
  }

  const handleReceiptionOrder = async (item: IOrderV3): Promise<any> => {
    try {
      let res = {
        status: false,
        data: undefined,
        message: "",
      }
      let params = {
        order_ids: [item?.id],
        warehouse_action: item?.warehouse_action,
        payment_action: item?.payment_action,
        shipping_action: item?.shipping_action
      }


      let resApi = await OrderAPI.acceptOrderInWarehouse(params);
      if (resApi.Status) {
        res.status = true;
        res.message = resApi.Message;
        return res;
      }
      res.message = resApi.Message;
      return res;
    } catch (e) {
      console.log(e);

    }
  }

  return <WarehouseSaleOrdersContext.Provider value={{
    ...context,
    provinceSelectted,
    setProvince,
    updateActionOrder,
    handleReceiptionOrder
  }}>
    {children}
  </WarehouseSaleOrdersContext.Provider >
})
export { WarehouseProcessOrderProvider };

