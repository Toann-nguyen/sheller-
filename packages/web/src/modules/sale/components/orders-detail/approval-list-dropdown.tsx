import { Dropdown } from 'antd';
import { getColorFromId } from 'core-common';
import { useSaleOrdersContext } from 'core-modules';
import { IApprovedInfo, IApproverOrder, SALE_APPROVAL_STATE_V3 } from 'core-server';
import { observer } from 'mobx-react';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase, Loading } from 'web-components';


// ApprovalListDropdown component 2: chờ duyệt, 4: đã duyệt, 5: từ chối, 3: hủy
export const ApprovalListDropdown: React.FC = observer(() => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  const { itemView, getApproversOrder } = useSaleOrdersContext()
  const [isFetching, setIsFetching] = useState<boolean>(false)
  const [dataApprove, setDataApprove] = useState<IApprovedInfo[] | IApproverOrder[]>([])

  //render order status cho phê duyệt đơn hàng
  const renderOrderStatus = () => {
    switch (itemView?.sale_approval_state) {
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_WAIT_APPROVAL:
        return { label: t("waiting_approval"), color: "text-orange-400", label2: t('approver') }
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED:
        return { label: t("approved"), color: "text-green-500", label2: t('approver') }
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_REJECTED:
        return { label: t("rejected"), color: "text-red-300", label2: t('rejecter') }
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_CANCELED:
        return { label: t("cancelled"), color: "text-gray-500", label2: t('canceler') }
      default:
        return { label: t("waiting_approval"), color: "text-orange-400", label2: t('approver') }
    }
  }

  const getDataApprove = async () => {
    setIsFetching(true)
    try {
      const res = await getApproversOrder()
      if (res.status) {
        if (res?.data && res?.data?.length > 0) {
          setDataApprove(res?.data[0]?.value?.order)
        }
      }
    } catch (error) {
      setIsFetching(false)
      console.log("ERROR", error)
    }
    setIsFetching(false)

  }

  // Chỉ khi đơn chờ phê duyệt mới lấy ra danh sách người phê duyệt
  useEffect(() => {
    if (itemView?.approval_configs?.order_need_approval) {
      if (itemView?.sale_approval_state === SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_WAIT_APPROVAL) {
        getDataApprove()
      }
      if (itemView?.sale_approval_state === SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED) {
        if (itemView?.approved_info) {
          setDataApprove([itemView.approved_info])
        }
      }
    }
  }, [itemView?.id])

  useEffect(() => {
    if (itemView?.approved_info) {
      setDataApprove([itemView.approved_info])
    }
  }, [itemView?.approved_info])

  const content = (
    <div className="w-[240px] max-h-[264px] pt-3 pb-2 bg-white shadow-md border border-gray-50 overflow-y-auto">
      <span className='px-3 text-lmd text-gray-900 font-medium'>{renderOrderStatus()?.label2}</span>
      <div className="flex flex-col">
        {isFetching && <div className="flex items-center justify-center h-[224px]">
          <Loading />
        </div>}
        {(!isFetching && itemView?.approval_configs?.order_need_approval === 1 && dataApprove?.length > 0) && dataApprove?.map((item, index) => {
          return (
            <div className="flex items-start gap-2 px-3 py-2 hover:bg-gray-50">
              <div key={index} className="flex items-center gap-2">
                <div
                  style={{ backgroundColor: getColorFromId(item.id!) }}
                  className="h-10 w-10 font-medium flex-none text-white text-[24px] leading-[36px] flex items-center justify-center bg-green-400 rounded-full">
                  {item.approved_by_name?.toUpperCase()?.charAt(0) || item?.fullname?.toUpperCase()?.charAt(0)}
                </div>
                <div className="w-full flex flex-col gap-1">
                  <span className='text-lmd text-gray-700 font-medium line-clamp-1'>{item.approved_by_name || item?.fullname}</span>
                  <span className='text-lmd text-gray-500 line-clamp-1'>{item.approved_username || item?.username}</span>
                </div>
              </div>
            </div>
          )
        })}
        {(!isFetching && itemView?.approval_configs?.order_need_approval === 1 && dataApprove?.length === 0) && (<div className="flex items-center justify-center h-20">{t("no_data")}</div>)}
        {(!isFetching && itemView?.approval_configs?.order_need_approval === 0) && <div className="flex items-center justify-center h-20">{t("orders_are_approved_automatically")}</div>}
      </div>
    </div>
  );

  return (
    <div className="flex items-center gap-2">
      <span className={`${renderOrderStatus()?.color} text-lmd`}>{renderOrderStatus()?.label}</span>
      <Dropdown dropdownRender={() => content} trigger={['hover']} placement="bottomLeft">
        <button>
          <IconBase icon="infor-outline" size={20} color={Colors.blue[400]}></IconBase>
        </button>
      </Dropdown>
    </div>
  );
});

