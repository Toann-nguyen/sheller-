import { QuantityProductWarehouseModel } from 'core-model';
import { ListWareHouseAssignOrderModalType, ListWareHousesModalContext, ProcessOrdersV3ContextType } from 'core-modules';
import { IOrderDetailV3, IOrderV3 } from 'core-server';
import { observer } from "mobx-react";
import { useContext, useState } from 'react';
import { useTranslation } from "react-i18next";
import { InfoOptionProcessingOrder } from 'src/modules/order/containers/processing/modal-assign-order/modal-one/info-option-processing-order';
import { ItemPackageProcessingOrder } from 'src/modules/order/containers/processing/modal-assign-order/modal-one/item-package-processing-order';
import { Colors } from "web-assets";
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, IconBase, Toast } from "web-components";

interface IProps {
  orderItem?: IOrderDetailV3 | IOrderV3;
  contextParent: any
  onCloseModal: (value: boolean) => void;
}

export const ModalAssignOrder = observer(({ onCloseModal, contextParent, orderItem }: IProps) => {
  const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });
  const { onHandOverOrder } = useContext(ListWareHousesModalContext) as ListWareHouseAssignOrderModalType;
  const { onRefresh } = useContext(contextParent) as ProcessOrdersV3ContextType;
  const [itemSelected, setItemSelected] = useState<QuantityProductWarehouseModel>()
  const [wareHouseSelectError, setWareHouseSelectError] = useState<string>()

  const handleHandOver = async () => {
    if (!itemSelected) {
      setWareHouseSelectError(t('warehouse_select_error')!)
      return
    };
    showLoading()
    let res = await onHandOverOrder([orderItem?.id!], itemSelected.warehouse_id!);
    if (res.status) {
      Toast(res.message || "", 'success');
      onCloseModal(false);
      setItemSelected(undefined);
      setWareHouseSelectError(undefined)
      onRefresh();
    } else {
      Toast(res.message || "", 'error');
    }
    hideLoading()
  }

  const handleCloseModal = () => {
    onCloseModal(false);
    setItemSelected(undefined);
    setWareHouseSelectError(undefined)
  }

  return (
    <div className='h-full flex flex-col justify-between' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          <span className='text-llg text-black font-medium'>
            <span>#{orderItem?.code}</span>
            {" - "}
            {t('title')}
          </span>
          <button onClick={handleCloseModal}
          >
            <IconBase icon='close-outline' size={20} color={Colors.black} />
          </button>
        </div>
      </div>
      <div className="w-full  h-full bg-white flex flex-col overflow-y-auto">
        <ItemPackageProcessingOrder item={orderItem!} />
        <InfoOptionProcessingOrder itemSelected={itemSelected} setItemSelected={setItemSelected} orderItem={orderItem!} wareHouseSelectError={wareHouseSelectError!} />
      </div>
      <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
        <ButtonBase label={t('cancel') || ''} size='xs'
          onClick={handleCloseModal}
        />
        <ButtonBase
          template='ActionBlue'
          size='xs'
          label={t('complete') || ''}
          iconLeft="complete"
          onClick={handleHandOver}
        />
      </div>
    </div>
  )
})
