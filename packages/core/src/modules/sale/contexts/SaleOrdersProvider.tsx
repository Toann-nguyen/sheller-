
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { StatusSortrOrderProcess } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { AccountingAPI, AddvanceSettingAPI, CreateInComePlanDataModel, IOrder, IOrderDetailV3, IOrderV3, OrderAPI, OrderType, SALE_APPROVAL_STATE_V3, STATE_PROCESSING_ORDER_ASSIGN, VIEW_ORDER_TYPE } from '../../../based/servers';
import { BillType, IUser, ResponseUseCase } from '../../../models';
import { useCoreStores } from '../../../stores';
import { OrdersUseWareHouseCase } from '../usecase/order-warehouse-usecase';
import { useManagementSaleOrderContext } from './management-sale-order-context';


type StateShowHideOrderDetailType = {
  id?: number
  key:
  'check'
  | 'packing'
  | 'export'
  | 'call_for_shipping_quote'
  | 'select_shipping_unit'
  | 'hand_over_transportation'
  | 'compare_shipping_costs'
  | 'shipping_unit_status'
  | 'deposit'
  | 'payment_plan'
  isShow: boolean;
}

export class SaleOrderFilterType extends IContextFilter {
  @observable include?: string = "sales_order_items"
  @observable lead_id?: number;
  @observable status?: string = undefined;
  @observable sort: string = '-' + StatusSortrOrderProcess.created_at;
  @observable type?: OrderType[] = [OrderType.TYPE_POS, OrderType.TYPE_TELESALES];
  @observable created_at: string = `${moment().subtract(30, 'days').format('YYYY-MM-DD')},${moment().format("YYYY-MM-DD")}`;
  @observable state?: STATE_PROCESSING_ORDER_ASSIGN;
  @observable viewTypes?: VIEW_ORDER_TYPE;
  @observable users_created?: IUser[] = [];
  @observable created_by_id?: string = undefined;
  @observable sale_approval_state?: SALE_APPROVAL_STATE_V3;
  constructor() {
    super();
    makeObservable(this);
  }
};

export class SaleOrdersContextType extends IBaseContextType<IOrder | IOrderV3, SaleOrderFilterType> {
  onViewLayout!: (orderId: Number) => void;
  activeTab?: string;
  setActiveTab!: (value) => void;
  itemView?: IOrderDetailV3 = undefined;
  isViewDetail: Number = 0;
  setViewDetail!: (value: Number) => void;
  isFetchingDetail: boolean = false;
  viewType?: VIEW_ORDER_TYPE;
  setListStateContent!: (value: StateShowHideOrderDetailType[]) => void;
  listStateContent?: StateShowHideOrderDetailType[];
  isShowContent!: (key: string) => boolean;
  handleToggleStateContent!: (key: string) => void;
  addMutipleIncomePlan!: () => Promise<ResponseUseCase<any>>;
  onCancelOrder!: (id: number) => Promise<any>;
  onRefuseOrder!: (id: number) => Promise<any>;
  onAgreeApprovalOrder!: (id: number) => Promise<any>;
  getApproversOrder!: () => Promise<any>;
};

export const SaleOrdersContext = React.createContext<SaleOrdersContextType | null>(null);

interface IProviderProps {
  children: React.ReactChild,
  lead_id?: number;
  state?: SALE_APPROVAL_STATE_V3;
  viewType?: VIEW_ORDER_TYPE;
}


export const useSaleOrdersContext = () => {
  return React.useContext(SaleOrdersContext) as SaleOrdersContextType;
}

const SaleOrdersProvider = observer(({ children, lead_id, state, viewType }: IProviderProps) => {
  const context = useBaseContextProvider<SaleOrderFilterType, IOrder | IOrderV3>(new SaleOrderFilterType(), request);
  const [activeTab, setActiveTab] = React.useState<string>();
  const [itemView, setItemView] = React.useState<IOrderDetailV3>(new IOrderDetailV3());
  const [isViewDetail, setViewDetail] = React.useState<Number>(0);
  const [isFetchingDetail, setFetchingDetail] = React.useState<boolean>(false);
  const { filter, isRefreshing } = useManagementSaleOrderContext();
  const { sessionStore } = useCoreStores();

  const [listStateContent, setListStateContent] = React.useState<StateShowHideOrderDetailType[]>([
    { key: 'check', isShow: true },
    { key: 'packing', isShow: true },
    { key: 'export', isShow: true },
    { key: 'call_for_shipping_quote', isShow: true },
    { key: 'select_shipping_unit', isShow: true },
    { key: 'hand_over_transportation', isShow: true },
    { key: 'compare_shipping_costs', isShow: true },
    { key: 'shipping_unit_status', isShow: true },
    { key: 'deposit', isShow: true },
    { key: 'payment_plan', isShow: true },
  ]);
  const onViewLayout = async (orderId) => {
    setViewDetail(orderId);
    await setFetchingDetail(true)
    await OrderAPI.detailOrdersV3(orderId).then((res) => {
      if (res.Status) {
        let newObejct = Object.assign(new IOrderDetailV3(), res?.Data?.data)
        if (newObejct?.income_plan && newObejct?.income_plan.length > 0) {
          newObejct!.income_plan = newObejct?.income_plan.map(el => {
            let newIncomePlan: CreateInComePlanDataModel = Object.assign(new CreateInComePlanDataModel(), el)
            newIncomePlan!.expect_bill_amount = el.expected_amount as string
            return newIncomePlan
          })
          newObejct!.total_money_in_plan_unCancel = newObejct.income_plan.filter(el => el.status != BillType.CANCEL).reduce((total, item) => total + Number(item.expected_amount), 0)
        } else {
          newObejct.income_plan = []
        }
        setItemView(newObejct);
      }
    }).catch((err) => {
      console.log("err", err);
    }).finally(() => {
      setFetchingDetail(false);
    });
  }

  React.useEffect(() => {
    if (isRefreshing) {
      context.onRefresh()
    }
  }, [isRefreshing])


  React.useEffect(() => {
    if (lead_id)
      context.filter!.lead_id = lead_id;
    context.onRefresh();
  }, [filter?.created_at, state])


  // React.useMemo(() => {
  //   if (lead_id)
  //     context.filter!.lead_id = lead_id;
  //   context.onRefresh();
  // }, [])

  async function request(filter: SaleOrderFilterType, index: number, pageSize: number): Promise<{ count: number, list: IOrder[] | IOrderV3[], offset: number }> {
    let result;
    const uc = new OrdersUseWareHouseCase();
    if (viewType === VIEW_ORDER_TYPE.APPROVE_ORDER || viewType === VIEW_ORDER_TYPE.SALE_ORDER) {
      if (state && Object.values(SALE_APPROVAL_STATE_V3).includes(state as SALE_APPROVAL_STATE_V3)) {
        filter.sale_approval_state = state as SALE_APPROVAL_STATE_V3;
      }
    }
    // if (viewType === VIEW_ORDER_TYPE.SALE_ORDER) {
    //   if (state && Object.values(STATE_PROCESSING_ORDER_ASSIGN).includes(state as STATE_PROCESSING_ORDER_ASSIGN)) {
    //     filter.state = state as STATE_PROCESSING_ORDER_ASSIGN;
    //   }
    // }
    if (lead_id) {
      filter.lead_id = lead_id;
      result = await uc.fetchInternal({
        ...filter,
        is_skip_warehouse: true,
      }, index, pageSize);
    } else {
      result = await uc.fetchInternalOrderV3({
        ...filter,
        is_skip_warehouse: true,
      }, index, pageSize);
    }
    return result;
  }

  const getApproversOrder = async (): Promise<ResponseUseCase<any>> => {
    let uc: ResponseUseCase<any> = {
        status: false,
        message: '',
        data: []
    }
    let res = await AddvanceSettingAPI.getApproveRole();
    if (res.Status) {
        uc.status = true;
        uc.message = res.Message;
        uc.data = res.Data.data;
        return uc;
    } else {
        uc.message = res.Message;
        return uc;
    }
}

  const isShowContent = (key: string): boolean => {
    return listStateContent?.find(item => item.key === key)?.isShow ?? false;
  }

  const addMutipleIncomePlan = async () => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }

    let param = {
      "order_id": itemView?.id,
      "income_plan": itemView?.income_plan?.filter(el => el.idUpdate).map(el => {
        return {
          "amount": el.expect_bill_amount,
          "payment_duedate": moment(el.payement_due_date).format("YYYY-MM-DD"),
          "reason": el.reason
        }
      }),
      "payer_name": itemView?.buyer_info?.name, // Người nộp
      "payer_address": itemView?.buyer_info?.address,
      "province": itemView?.buyer_info?.province,
      "province_gso_id": itemView?.buyer_info?.province_gso_id,
      "district": itemView?.buyer_info?.district,
      "district_gso_id": itemView?.buyer_info?.district_gso_id,
      "ward": itemView?.buyer_info?.ward,
      "ward_gso_id": itemView?.buyer_info?.ward_gso_id,
      "payer_information": {
        "collecter_id": sessionStore.profile?.id,
        "collecter_name": sessionStore.profile?.fullname
      }
    }

    let resApi = await AccountingAPI.addMutipleInomeplan(param)
    if (resApi.Status) {
      res.status = true;
      res.message = resApi.Message
    }
    resApi.Message
    return res
  }

  const handleToggleStateContent = (key: string) => {
    const newState = listStateContent?.map(item => {
      if (item.key === key) {
        return {
          ...item,
          isShow: !item.isShow
        }
      }
      return item;
    });
    setListStateContent(newState);
  }

  const onCancelOrder = async (id: number): Promise<ResponseUseCase<any>> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }

    let params = {
      id: id
    }

    await OrderAPI.cancelOrder(params).then(async resApi => {
      if (resApi.Status) {
        res.status = true
        res.message = resApi.Message
      } else {
        res.status = false
        res.message = resApi.Message
      }
    })
    return res;
  }
  const onRefuseOrder = async (id: number): Promise<ResponseUseCase<any>> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }

    let params = {
      order_id: id
    }

    await OrderAPI.rejectApproveOrder(params).then(async resApi => {
      if (resApi.Status) {
        res.status = true
        res.message = resApi.Message
      } else {
        res.status = false
        res.message = resApi.Message
      }
    })
    return res;
  }
  const onAgreeApprovalOrder = async (id: number): Promise<ResponseUseCase<any>> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }

    let params = {
      order_id: id
    }

    await OrderAPI.acceptApproveOrder(params).then(async resApi => {
      if (resApi.Status) {
        res.status = true
        res.message = resApi.Message
      } else {
        res.status = false
        res.message = resApi.Message
      }
    })
    return res;
  }

  return <SaleOrdersContext.Provider value={{
    ...context,
    getApproversOrder,
    onViewLayout,
    activeTab,
    setActiveTab,
    itemView,
    isViewDetail,
    setViewDetail,
    addMutipleIncomePlan,
    isFetchingDetail,
    viewType,
    setListStateContent,
    listStateContent,
    isShowContent,
    handleToggleStateContent,
    onCancelOrder,
    onRefuseOrder,
    onAgreeApprovalOrder
  }}>
    {children}
  </SaleOrdersContext.Provider >
})
export { SaleOrdersProvider };

