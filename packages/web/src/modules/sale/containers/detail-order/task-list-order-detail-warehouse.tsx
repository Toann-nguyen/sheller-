import { Modal } from "antd";
import { ListWareHouseAssignOrderModalType, ListWareHouseModalProvider, ListWareHousesModalContext, useAcceptOrderInWarehouseContext, useProcessingDetailOrderV3Context } from "core-modules";
import { IOrderDetailV3, WAREHOUSE_PROCESSING_STATE } from "core-server";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ModalConfirmationDelete } from "src/based/components/custom/modal-confirmation-delete";
import { TaskListOrderWarehouse } from "src/modules/sale/containers/detail-order/task-list-order-warehouse";
import { ModalDenyOrder } from "src/modules/warehouse/containers/process-orders/modal-deny-order/modal-deny-order";
import { ListActionProcessingOrderWarehouseLabel } from "src/modules/warehouse/containers/process-orders/order-detail/list-action-processing-order-label-warehouse";
import { ButtonBase, IconBase } from "web-components";

interface IProps {
  divRef: React.RefObject<HTMLDivElement>;
  data: IOrderDetailV3
}
export const TaskListOrderDetailWarehouse = observer(({ divRef, data }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  const { onHandOverOrder } = useContext(ListWareHousesModalContext) as ListWareHouseAssignOrderModalType;
  const [closeModalDeny, onCloseModalDeny] = useState<boolean>(false);
  const { dataOrder, updateActionOrder } = useAcceptOrderInWarehouseContext();
  const { getDetail, isOpenModalConfirmReception, setOpenModalConfirmReception } = useProcessingDetailOrderV3Context();

  const handleConfirmReception = async () => {
    return await updateActionOrder(data.id!, data.pay_type!)
  }

  const isActionable = (state) => {
    return state === WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_WAITING;
  }

  return (
    <>
      <div ref={divRef} className="flex-none w-full h-full shadow-[0px_4px_16px_0px_#00000026] rounded-sm">
        <div className="flex items-center gap-2 text-gray-900 p-3 bg-gray-50">
          <IconBase icon="task-outline" size={20} color="currentColor" />
          <span className="text-llg font-medium">{t('things_to_do')}</span>
        </div>
        <div className="flex flex-col gap-2.5 py-3 text-lmd text-gray-700">
          <ListActionProcessingOrderWarehouseLabel data={data} dataOrder={dataOrder} />
          <TaskListOrderWarehouse orderId={Number(data?.id)} />

          {isActionable(data?.warehouse_processing_state) &&
            <div className="flex flex-col gap-2 w-full my-2 px-2">
              <ButtonBase
                template="ActionBlue"
                label={t('reception') || ''}
                className="flex items-center justify-center h-[38px]"
                size="small"
                onClick={() => {
                  setOpenModalConfirmReception(true)
                }}
              />
              <ButtonBase
                template="ActionOrangeOutline"
                label={t("refuse") || ''}
                className="flex items-center justify-center h-[36px]"
                size="small"
                onClick={() => {
                  onCloseModalDeny(true)
                }}
              />
            </div>}

        </div>
      </div>
      {
        isOpenModalConfirmReception &&
        <ModalConfirmationDelete
          setOpen={value => setOpenModalConfirmReception(value)}
          openModal={isOpenModalConfirmReception}
          modalLabel={t('notification')}
          modalTitle={t('note')}
          modalContent={t('are_you_sure_you_want_to_reception_the_order', { orderCode: data?.code })}
          modalCancel={t('cancel')}
          modalSave={t('confirm')}
          onClickSave={() => handleConfirmReception()}
          onRefresh={getDetail}
        />
      }
      <Modal
        closable={false}
        open={closeModalDeny}
        footer={null}
        onCancel={() => {
          onCloseModalDeny(false);
        }}
        className='ant-deny-order'
      >
        <ListWareHouseModalProvider>
          <ModalDenyOrder orderItem={data} onCloseModal={(value) => onCloseModalDeny(value)} />
        </ListWareHouseModalProvider>
      </Modal>
    </>
  )
})

interface IProps2 {
  checked: boolean;
  label: string;
}

const ItemTask = ({ checked, label }: IProps2) => {
  return (
    <div className="flex items-center">
      <button className="w-7 h-7 rounded-full hover:bg-gray-100 hover:text-blue-600 flex items-center justify-center flex-none">
        {checked && <IconBase icon="checkbox-outline" size={16} color="currentColor" />}
        {!checked && <IconBase icon="square" size={16} color="currentColor" />}
      </button>
      <span className="text-md text-gray-900">{label}</span>
    </div>
  )
}
