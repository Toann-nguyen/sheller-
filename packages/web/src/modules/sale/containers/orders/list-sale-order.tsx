import classNames from "classnames"
import { StatusSortrOrderProcess } from "core-assets"
import { SaleOrdersContext, SaleOrdersContextType, SaleOrdersProvider, useSaleOrdersContext } from "core-modules"
import { IOrder } from "core-server"
import { observer } from "mobx-react"
import { useEffect, useRef } from "react"
import { useTranslation } from "react-i18next"
import { useLocation } from "react-router-dom"
import { ListAdvanceSort2 } from "src/based/components/list/list-advance-sort-2"
import { BaseList2 } from "src/based/containers/base-list-2"
import { SaleOrdersFilterDefaultContainer } from "src/modules/sale/components/orders-detail/sale-orders-filter-default-container"
import { SaleOrdersDetail } from "src/modules/sale/screens/sale-orders-detail"
import { FilterToolbarSaleOrdersCustom } from "../../components/orders/filter-toolbar-sale-orders-custom"
import { ItemSaleOrders } from "../../components/orders/item-sale-orders"
// import { SaleOrdersDetail } from "src/modules/sale/screens/sale-orders-detail"


// Component này sử dụng cho Order trong sale và màn hình phê duyệt đơn hàng,
// viewType để xác định xem là màn hình OrderSale hay là ApprovalOrder
export const ListSaleOrder = observer(({ state, viewType }) => {
  return <SaleOrdersProvider state={state} viewType={viewType}>
    <SaleOrders />
  </SaleOrdersProvider>
})

const SaleOrders = observer(() => {
  const [t, i18n, ready] = useTranslation('order', { keyPrefix: 'order_detail' });
  const { data, onViewLayout, itemView, isViewDetail, onRefresh, filter, loading } = useSaleOrdersContext()
  const location = useLocation();
  const divRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (location.state?.order) {
      onViewLayout(location.state?.order);
    }
  }, [location.state])

  const dataSort = [
    {
      key: '-' + StatusSortrOrderProcess.created_at,
      label: t('created_at_asc') || ''
    },
    {
      key: '+' + StatusSortrOrderProcess.created_at,
      label: t('created_at_desc') || ''
    }
  ];

  return <div className="w-full h-full flex flex-col" >
    <div id="sale-orders" className="w-full h-full flex flex-col">
      <ListAdvanceSort2 dataSort={dataSort} context={SaleOrdersContext} />
      <SaleOrdersFilterDefaultContainer />
      <div id="sale-orders-container" className="flex flex-col flex-grow  w-full overflow-y-auto">
        <div className="flex flex-row w-full h-full  ">
          <div className={classNames("flex flex-col", { "w-full": !isViewDetail }, { "w-[440px] flex-none overflow-x-hidden overflow-y-auto": isViewDetail })}>
            <BaseList2<IOrder, SaleOrdersContextType>
              advanceHeader={<div></div>}
              renderItem={(item, index) => <ItemSaleOrders item={item} key={index} />}
              filterToobarCustom={<FilterToolbarSaleOrdersCustom />}
              context={SaleOrdersContext}
              label={t('order')?.toLowerCase() || ''}
            />
          </div>
          {!!isViewDetail &&
            // <CollapseExtend isOpen={!!(itemView?.id)}>
            <div ref={divRef} className="w-full h-full overflow-y-auto">
              {/* <DetailOrderProvider id={String(itemView?.id) || ''}> */}
              <SaleOrdersDetail />
              {/* </DetailOrderProvider> */}
            </div>
            // </CollapseExtend>
          }
        </div>
      </div>
    </div>
  </div>

})
