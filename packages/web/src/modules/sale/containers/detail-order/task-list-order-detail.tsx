import { Modal } from "antd";
import classNames from "classnames";
import { ListWareHouseAssignOrderModalType, ListWareHouseModalProvider, ListWareHousesModalContext, useCreateModalProcessOrderContext, useProcessingDetailOrderV3Context } from "core-modules";
import { IOrderDetailV3, SALE_APPROVAL_STATE_V3, STATE_PROCESSING_ORDER_ASSIGN } from "core-server";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ListActionProcessingOrderLabel } from "src/modules/order/components/processing/list-action-processing-order-label";
import { ModalEvictionOrder } from "src/modules/order/containers/processing/modal-eviction-order/modal-eviction-order";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, ButtonIcon, IconBase, ImageView, Toast } from "web-components";
import { ModalChooseProcessingWarehouse } from "./modal-choose-processing-warehouse/modal-choose-processing-warehouse";
const {confirm} = Modal

interface IProps {
  divRef: React.RefObject<HTMLDivElement>;
  data: IOrderDetailV3 | any
}
export const TaskListOrderDetail = observer(({ divRef, data }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  const { onHandOverOrder, onRevokeOrder } = useContext(ListWareHousesModalContext) as ListWareHouseAssignOrderModalType;
  const [wareHouseSelectError, setWareHouseSelectError] = useState<string>()
  const { warehouseSelected, setWarehouseSelected, isOpenWarehouseProcessing, setOpenWarehouseProcessing, onCancelOrder, getDetail } = useProcessingDetailOrderV3Context();
  const { dataOrder, updateActionOrder, clearData } = useCreateModalProcessOrderContext();
  const [closeModalEviction, onCloseModalEviction] = useState(false)

  console.log("DATAA_ORDDD", dataOrder)
  const onUpdateAction = async () => {
    if (!warehouseSelected) {
      setWareHouseSelectError(t('please_select_warehouse') || "")
      return
    };
    try {
      let res;
      res = await updateActionOrder(data.id!, data.pay_type!)
      if (res?.status) {
        await handleHandOver()
      } else {
        Toast(res.message, 'error');
      }
    }
    catch (error) {
      console.log(error)
    }
  }

  const handleUpdateTasks = async () => {
    try {
      showLoading()
      let res;
      res = await updateActionOrder(data.id!, data.pay_type!)
      if (res?.status) {
        Toast(res.message, 'success')
      } else {
        Toast(res.message, 'error');
      }
    }
    catch (error) {
      console.log(error)
    }
    finally {
      hideLoading()
    }
  }

  const onCancelOrderItem = async () => {
    confirm({
      title: t("warning_cancel_order"),
      content: t('confirm_cancel_title'),
      onOk() {
        handleCancelOrder();
      },
      onCancel() {
        console.log('Cancel');
      },
    });
  }

  const handleHandOver = async () => {
    showLoading()
    let res = await onHandOverOrder([data?.id!], warehouseSelected?.warehouse_id!);
    if (res.status) {
      Toast(res.message || "", 'success');
      setWarehouseSelected(undefined);
      setWareHouseSelectError(undefined)
    } else {
      Toast(res.message || "", 'error');
    }
    await getDetail()
    hideLoading()
  }
  

  const handleCancelOrder = async () => {
    showLoading()
    let res = await onCancelOrder(data?.id);
    if (res.status) {
      Toast(res.message || "", 'success');
      setWarehouseSelected(undefined);
      setWareHouseSelectError(undefined)
    } else {
      Toast(res.message || "", 'error');
    }
    await getDetail()
    hideLoading()
  }

  const ButtonHandOver = () => {
    return (
      <ButtonBase
        template="ActionBlue"
        label={t('handed_over_for_processing') || ''}
        className="flex items-center justify-center h-[38px]"
        size="small"
        onClick={() => onUpdateAction()}
      />
    )
  }

  const ButtonUpdateTasks = () => {
    return (
      <ButtonBase
        template="ActionBlue"
        label={t('update_task') || ''}
        className="flex items-center justify-center h-[38px]"
        size="small"
        onClick={() => handleUpdateTasks()}
      />
    )
  }

  const ButtonRevoke = () => {
    return (
      <ButtonBase
        template="ActionOrange"
        label={t('recall') || ''}
        className="flex items-center justify-center h-[38px]"
        size="small"
        onClick={() => onCloseModalEviction(true)}
      />
    )
  }

  const ButtonCancel = () => {
    return (
      <ButtonBase
        template="ActionOrangeOutline"
        label={t("cancel_order") || ''}
        className="flex items-center justify-center h-[36px]"
        size="small"
        onClick={() => onCancelOrderItem()}
      />
    )
  }

  const renderProcessingWarehouse = () => {
    if (data.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_ACCEPTED ||
      data.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED ||
      data.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE
    ) {
      return (
        <>
          {data?.assign_to_warehouse_info ? <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <ImageView id={data?.assign_to_warehouse_info?.image_ids?.[0]} className="h-[38px] w-[66px] object-cover flex-none border border-gray-100 rounded-sm" />
              <div className="flex flex-col">
                <span className="text-llg text-gray-900 font-medium line-clamp-1">{data?.assign_to_warehouse_info?.name}</span>
                <span className="text-lmd text-gray-500 line-clamp-2">{`${data?.assign_to_warehouse_info?.address}, ${data?.assign_to_warehouse_info?.ward}, ${data?.assign_to_warehouse_info?.district}, ${data?.assign_to_warehouse_info?.province}`}</span>
              </div>
            </div>
          </div> : <div className="mx-2 h-[60px] flex items-center justify-center  text-gray-700">
            {t('no_information')}
          </div>
          }
        </>
      )
    } else {
      if (warehouseSelected) {
        return (
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <ImageView id={warehouseSelected?.warehouse_info?.image_ids?.[0]} className="h-[38px] w-[66px] object-cover flex-none border border-gray-100 rounded-sm" />
              <div className="flex flex-col">
                <span className="text-llg text-gray-900 font-medium line-clamp-1">{warehouseSelected?.warehouse_info?.name}</span>
                <span className="text-lmd text-gray-500 line-clamp-2">{`${warehouseSelected?.warehouse_info?.address}, ${warehouseSelected?.warehouse_info?.ward?.name}, ${warehouseSelected?.warehouse_info?.district?.name}, ${warehouseSelected?.warehouse_info?.province?.name}`}</span>
              </div>
            </div>

            <ButtonIcon
              icon="reload1-outline"
              size={"xxs"}
              color="currentColor"
              className="hover:text-blue-400 ml-2.5 h-7 w-7 flex-none"
              onClick={() => setOpenWarehouseProcessing(true)}
            />
          </div>
        )
      }
      return (
        <div className="w-full flex items-center justify-center">
          <div
            onClick={() => setOpenWarehouseProcessing(true)}
            className={classNames("w-[220px] h-[60px] flex-none flex items-center justify-center gap-x-2 flex-wrap tex-lmd border border-dashed cursor-pointer hover:border-blue-600 hover:text-blue-600", {
              "text-gray-500 border-gray-100 ": !wareHouseSelectError,
              "text-red-300 border-red-300": wareHouseSelectError
            })}
          >
            <IconBase icon="storehouse-outline" size={16.7} color="currentColor" />
            <span>{wareHouseSelectError || t('choose_processing_warehouse')}</span>
          </div>
        </div>
      )
    }
  }

  const renderButtonAction1 = () => {
    if (data.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW) {
      if (Boolean(data?.approval_configs?.order_need_approval)) {
        if (data?.sale_approval_state === SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED) {
          //Đã phê duyệt hiển thị nút bàn giao cho kho
          return <ButtonHandOver />
        } else {
          //Đơn chưa được phê duyệt hiển thị nút hoàn thành các việc cần xử lý
          return <ButtonUpdateTasks />
        }
      } else {
        return <ButtonHandOver />
      }
    }
    switch (data?.state) {
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE:
        return <ButtonRevoke />
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED:
        return <ButtonHandOver />
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED:
        return <ButtonHandOver />
      default:
        return <></>

    }
  }

  const renderButtonAction2 = () => {
    switch (data?.state) {
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE:
        return <ButtonCancel />;
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED:
        return <ButtonCancel />;
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW:
        return <ButtonCancel />;
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED:
        return <ButtonCancel />;
      default:
        return <></>
    }
  }

  // Hàm kiểm tra có ẩn hay hiển nút chọn kho xử lý hay không
  const isShowProcessWarehouse = () => {
    if (data.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW) {
      if (Boolean(data?.approval_configs?.order_need_approval)) {
        if (data?.sale_approval_state === SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED) {
          //Đã phê duyệt hiển thị nút bàn giao cho kho
          return true;
        } else {
          //Đơn chưa được phê duyệt hiển thị nút hoàn thành các việc cần xử lý
          return false
        }
      } else {
        return true
      }
    }
    return true
  }
  return (
    <>
      <div ref={divRef} className="flex-none w-full h-full shadow-[0px_4px_16px_0px_#00000026] rounded-sm">
        <div className="flex items-center gap-2 text-gray-900 p-3 bg-gray-50">
          <IconBase icon="task-outline" size={20} color="currentColor" />
          <span className="text-llg font-medium">{t('things_to_do')}</span>
        </div>
        <div className="flex flex-col gap-2.5 py-3 px-2 text-lmd text-gray-700">
          <ListActionProcessingOrderLabel data={data} dataOrder={dataOrder} />
          {isShowProcessWarehouse() && <div className="flex flex-col gap-y-3">
            <span className="text-lmd font-medium mx-3">4. {t('processing_warehouse')}</span>
            {renderProcessingWarehouse()}
          </div>}
          <div className="flex flex-col gap-2 w-full my-2">
            {renderButtonAction1()}
            {renderButtonAction2()}
          </div>

        </div>
      </div>
      {isOpenWarehouseProcessing &&
        <ListWareHouseModalProvider items={[data]}>
          <ModalChooseProcessingWarehouse
            orderItem={data}
            isOpenModal={isOpenWarehouseProcessing}
            onCloseModal={setOpenWarehouseProcessing}
            itemSelected={warehouseSelected}
            setItemSelected={setWarehouseSelected}
          />
        </ListWareHouseModalProvider>
      }
      <Modal
        closable={false}
        open={closeModalEviction}
        footer={null}
        onCancel={() => {
          onCloseModalEviction(false);
        }}
        className='ant-eviction-order'
      >
        <ListWareHouseModalProvider>
          <ModalEvictionOrder orderItem={data} onRefresh={getDetail} onCloseModal={(value) => onCloseModalEviction(value)} />
        </ListWareHouseModalProvider>
      </Modal>
    </>
  )
})


