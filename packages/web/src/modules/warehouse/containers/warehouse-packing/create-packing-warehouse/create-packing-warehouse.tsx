import { PACKING_WAREHOUSE_STATUS } from "core-model";
import { useCreatePackingWarehousesContext, useManagementPackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";
import { ModalNotiFyWarning } from "web-container";
import { HeaderAction } from "../../../components/warehouse-packing/create-warehouse-packing/header/header-action";
import { HeaderCreatePacking } from "../../../components/warehouse-packing/create-warehouse-packing/header/header-create-packing";
import { InforPackingtWarehouse } from "./info-container/infor-packing-warehouse";
import { TabListingPacking } from "./tab-listing-packing";

interface IProps {
}

let validateCallback: () => Promise<boolean>
let validateListCallback: () => Promise<boolean>


export const CreatePackingWarehouseContainer = observer((props: IProps) => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
  const { onRefresh, setCreateOrUpdate } = useManagementPackingWarehousesContext()
  const { clearData, rejectBill, data, nextStepAction, saveData } = useCreatePackingWarehousesContext()
  const [openModal, setOpenModal] = useState(false)

  const setValidateCallback = useCallback((value) => {
    validateCallback = value;
  }, []);

  const setValidateListCallback = useCallback((value) => {
    validateListCallback = value;
  }, []);

  const onClose = () => {
    clearData()
    setCreateOrUpdate(false)
    onRefresh();
  }

  const onReject = () => {
    setOpenModal(false)
    rejectBill()
    onClose()
  }

  const handleCancelIncomPlan = () => {
    onReject()
  }

  const checkInfo = async () => {
    if (validateCallback) {
      return await validateCallback();
    }
    return false;
  }
  const checkList = async () => {
    if (validateListCallback) {
      return await validateListCallback();
    }
    return false;
  }
  const onNextStep = async () => {
    try {
      data.isValidation = undefined;
      setTimeout(() => {
        data.isValidation = true;
      }, 200)
      let isCheckInfo = await checkInfo();
      let isCheckList = await checkList();
      if (!isCheckInfo || !isCheckList) return;
      showLoading()
      let res = await nextStepAction()
      hideLoading();
      if (!res.status) {
        Toast(res.message || '', 'error');
      } else {
        Toast(res.message || '', 'success');
      }
    } catch (error) {
      console.log(error, "error")
      hideLoading();
    }
    data.isValidation = undefined;
  }

  const onSave = async () => {
    try {
      data.isValidation = undefined;
      setTimeout(() => {
        data.isValidation = true;
      }, 200)
      let isCheckInfo = await checkInfo();
      let isCheckList = await checkList();
      if (!isCheckInfo || !isCheckList) return;
      showLoading()
      let resApi = await saveData();
      if (!resApi.status) {
        Toast(resApi.message || '', 'error');
      } else {
        Toast(resApi.message || '', 'success');
        onClose()
      }
      hideLoading();
    } catch (error) {
      console.log(error, "error")
      hideLoading();
    }
    data.isValidation = undefined;
  }

  return <div className="w-full">
    <HeaderAction />
    <HeaderCreatePacking />
    <InforPackingtWarehouse checkValidateCallBack={setValidateCallback} />
    <TabListingPacking checkValidateCallBack={setValidateListCallback} />
    <div className="w-full h-[52px] border-y py-[10px] px-3 flex flex-row items-center justify-end space-x-2">
      {data?.step! < PACKING_WAREHOUSE_STATUS.STATUS_COMPLETED &&
        <ButtonBase
          label={t('reject') || ''}
          onClick={() => setOpenModal(true)}
          size='xs'
          template='ActionBaseBorder'
        />
      }
      {data?.step! < PACKING_WAREHOUSE_STATUS.STATUS_COMPLETED &&
        <ButtonBase
          label={t('save') || ''}
          onClick={() => onSave()}
          size='xs'
          template='ActionOrangeOutline'
          iconLeft='save-outline'
        />}
      {data?.step! < PACKING_WAREHOUSE_STATUS.STATUS_COMPLETED &&
        <ButtonBase
          label={t('continue') || ''}
          onClick={() => onNextStep()}
          size='xs'
          template='ActionBlue'
          iconRight='arrowright'
        />}

      {data?.step! == PACKING_WAREHOUSE_STATUS.STATUS_COMPLETED &&
        <ButtonBase
          label={t('complete') || ''}
          onClick={onClose}
          size='xs'
          template='ActionBlue'
          iconLeft='complete'
        />}
      <ModalNotiFyWarning
        icon="warning"
        onCloseModal={setOpenModal}
        isOpenModal={openModal}
        onCancel={() => { setOpenModal(false) }}
        onConfirm={() => handleCancelIncomPlan()}
        message={t("reject_warning_message")}
      />
    </div>
  </div>
})
