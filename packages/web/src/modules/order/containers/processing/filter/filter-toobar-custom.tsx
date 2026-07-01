import { IProvinceShipping, IWarehouseAddress } from 'core-model';
import { ProcessOrdersV3Context, ProcessOrdersV3ContextType } from 'core-modules';
import { IOrderV3, SALE_APPROVAL_STATE_V3, STATE_PROCESSING_ORDER_ASSIGN } from 'core-server';
import { observer } from 'mobx-react';
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonIcon, Toast } from 'web-components';
import { FilterOrderByProvince } from './filter-order-by-province';
import { FilterOrderByWarehouse } from './filter-order-by-warehouse';

type SwithButtonType = "sort_province" | "sort_warehouse" | "sort_all"

export const ProcessFilterToobarCustom = observer(() => {
  const [t, i18n, ready] = useTranslation('process_order', { keyPrefix: 'list' });
  const { indexPage, pageSize, onRefresh, filter, total, onNext, onPrev, data, dataSelect, setDataSelect, onDelete } = useContext(ProcessOrdersV3Context) as ProcessOrdersV3ContextType;;
  const [provinceSelectted, setProvince] = useState<IProvinceShipping | undefined>(undefined)
  const [warehouseSelectted, setWarehouse] = useState<IWarehouseAddress | undefined>(undefined)

  let pageSizeTemp = pageSize * indexPage;
  if (pageSize * indexPage >= total) {
    pageSizeTemp = total;
  }
  let showIndexTemp = 1;
  if (indexPage > 1) {
    showIndexTemp = indexPage * pageSize - pageSize;
  }

  const fillterConfigData = () => {
    let dataSort: IOrderV3[] = []
    data.forEach(el => {
      if (Boolean(el.approval_configs?.order_need_approval) &&
        el.sale_approval_state == SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED &&
        el.state == STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW
      ) {
        dataSort.push(el)
      }
      if (!Boolean(el.approval_configs?.order_need_approval) &&
        el.state == STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW
      ) {
        dataSort.push(el)
      }
    })
    return dataSort
  }

  // const filterConfitionByProvince = (item: IOrderV3) => {
  //   if (Boolean(item.approval_configs?.order_need_approval) &&
  //     item?.sale_approval_state == SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED &&
  //     item.state == STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW
  //   ) {
  //     if (item.shipping_type == SHIPPING_TYPE.AT_STORE) {
  //       return item.receive_at_pos_info?.province_gso_id == provinceSelectted?.gso_id
  //     }
  //     if (item.shipping_type == SHIPPING_TYPE.BY_VENDOR) {
  //       return item.shipping_address?.province_gso_id == provinceSelectted?.gso_id
  //     }
  //     if (item.shipping_type == SHIPPING_TYPE.AT_WAREHOUSE) {
  //       return item.receive_at_warehouse_info == provinceSelectted?.gso_id
  //     }
  //   }
  //   if (!Boolean(item.approval_configs?.order_need_approval) && item.state == STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW) {
  //     if (item.shipping_type == SHIPPING_TYPE.AT_STORE) {
  //       return item.receive_at_pos_info?.province_gso_id == provinceSelectted?.gso_id
  //     }
  //     if (item.shipping_type == SHIPPING_TYPE.BY_VENDOR) {
  //       return item.shipping_address?.province_gso_id == provinceSelectted?.gso_id
  //     }
  //     if (item.shipping_type == SHIPPING_TYPE.AT_WAREHOUSE) {
  //       return item.receive_at_warehouse_info == provinceSelectted?.gso_id
  //     }
  //   }
  //   return null
  // }

  // const filterConfitionByProvince = (item: IOrderV3) => {
  //   if (Boolean(item.approval_configs?.order_need_approval) &&
  //     item?.sale_approval_state == SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED &&
  //     item.state == STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW
  //   ) {

  //   }
  //   return null
  // }


  const filterConfitionByWarehouse = (item: IOrderV3) => {
    if (Boolean(item.approval_configs?.order_need_approval) &&
      item.sale_approval_state == SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED
    ) {
      return item.assign_to_warehouse_id == warehouseSelectted?.id
    }
    if (!Boolean(item.approval_configs?.order_need_approval)) {
      return item.assign_to_warehouse_id == warehouseSelectted?.id
    }
    return null
  }

  useEffect(() => {
    if (provinceSelectted) {
      setDataSelect(data.filter(el => el.shipping_address?.address_infor?.province_gso_id == provinceSelectted.gso_id && el.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW))
    }
    if (!provinceSelectted) {
      setDataSelect([])
    }
  }, [provinceSelectted])

  useEffect(() => {
    if (warehouseSelectted) {
      setDataSelect(data.filter(el => filterConfitionByWarehouse(el)))
    }
    if (!warehouseSelectted) {
      setDataSelect([])
    }
  }, [warehouseSelectted])

  useEffect(() => {
    if (dataSelect.length == 0 && provinceSelectted) {
      Toast(t('no_orders_arrived', { provinceName: provinceSelectted?.name }), "info")
      setProvince(undefined)
    }
  }, [dataSelect])

  useEffect(() => {
    if (dataSelect.length == 0 && warehouseSelectted) {
      Toast(t('warehouse_does_not_process_any_orders', { warehouseName: warehouseSelectted?.name }), "info")
      setWarehouse(undefined)
    }
  }, [dataSelect])

  const switchButton = () => {
    let statusSelect = filter.state
    let isViewButton: SwithButtonType = "sort_province"
    if (statusSelect == STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW ||
      statusSelect == STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED ||
      statusSelect == STATE_PROCESSING_ORDER_ASSIGN.ALL) {
      isViewButton = "sort_province"
    }
    if (statusSelect == STATE_PROCESSING_ORDER_ASSIGN.STATE_ACCEPTED ||
      statusSelect == STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED ||
      statusSelect == STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED ||
      statusSelect == STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE) {
      isViewButton = "sort_warehouse"
    }
    return isViewButton
  }

  const onCheckAll = async () => {
    if (dataSelect.length == 0) {
      setDataSelect(fillterConfigData())
    } else {
      setDataSelect([])
    }
  }



  return (
    <div className='h-8 min-w-[440px] flex-none px-1.5 flex justify-between items-center bg-gray-50 border-b border-gray-100'>
      <div className='flex flex-row space-x-2 items-center'>
        {switchButton() == "sort_warehouse" && <FilterOrderByWarehouse
          warehouse={warehouseSelectted}
          onSelect={(item) => {
            setWarehouse(item)
          }}
        />}
        {switchButton() == "sort_province" && <FilterOrderByProvince
          province={provinceSelectted}
          onSelect={(item) => {
            setProvince(item)
          }}
        />}
        {/* {switchButton() == "sort_all" &&

          < CheckBox
            checked={dataSelect.length != 0}
            onChange={(_, e) => {
              e.stopPropagation()
              onCheckAll()
            }}
            size='md'
          />
        } */}
        <ButtonIcon
          size='xxs'
          icon='refresh-outline'
          className='h-7 w-7 flex items-center justify-center text-gray-700'
          onClick={() => onRefresh()}
        />

      </div>
      {total > 0 && (
        <div className='flex flex-row items-center'>
          <span className='text-xs mr-2 text-gray-800'>
            {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t('label_orders')}
          </span>
          <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
            disabled={indexPage === 1}
          />
          <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
            disabled={pageSize * indexPage >= total}
          />
        </div>
      )}
    </div>
  );
});
