import { DataCreateModalProcessOrderModel, useManagementProcessOrderContext } from "core-modules";
import { IOrderDetailV3, PaymentTaskAction, ShippingTaskAction, STATE_PROCESSING_ORDER_ASSIGN, WarehouseTaskAction } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
  data?: IOrderDetailV3;
  dataOrder?: DataCreateModalProcessOrderModel;
}

interface CheckboxState {
  id: number;
  checked: boolean;
  disabled: boolean;
  editable: boolean;
}

export const ListActionProcessingOrderLabel = observer(({ data, dataOrder }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" });
  const { warehouseState, setWarehouseState } = useManagementProcessOrderContext();

  const dataWarehouseCheckbox = [
    { id: WarehouseTaskAction.CHECK, label: t("check"), type: 'warehouse_action' },
    { id: WarehouseTaskAction.PACKING, label: t("packing"), type: 'warehouse_action' },
    { id: WarehouseTaskAction.EXPORT, label: t("export"), type: 'warehouse_action' },
    { id: WarehouseTaskAction.NOTES_PACKAGES, label: t("notes_packages"), type: 'warehouse_action' },
    { id: WarehouseTaskAction.RECEIVER_WAREHOUSE, label: t("receiver_warehouse"), type: 'warehouse_action' },
  ];

  const dataPaymentCheckbox = [
    { id: PaymentTaskAction.CHECK_COD_WITH_DVVC, label: t("check_COD_with_DVVC"), type: 'payment_action' },
    { id: PaymentTaskAction.REQUEST_A_VAT_INVOICE, label: t("request_a_vat_invoice"), type: 'payment_action' },
    { id: PaymentTaskAction.CHECK_ACCOUNT, label: t("check_account"), type: 'payment_action' }
  ];

  const dataShippingCheckbox = [
    { id: ShippingTaskAction.HAND_OVER, label: t("hand_over"), type: 'shipping_action' },
    { id: ShippingTaskAction.CHECK_SHIPPING, label: t("check_shipping"), type: 'shipping_action' },
    { id: ShippingTaskAction.CHECK_RETURN, label: t("check_return"), type: 'shipping_action' }
  ];

  const [shippingState, setShippingState] = useState<CheckboxState[]>([]);
  const [paymentState, setPaymentState] = useState<CheckboxState[]>([]);

  useEffect(() => {
    const updateStates = (state) => {
      const newWarehouseState = dataWarehouseCheckbox.map(item => {
        const status = getStatusForAction('warehouse_action', item.id);
        return {
          id: item.id,
          checked: status === 'done' || status === 'inprogress' || status === 'new',
          disabled: status === 'disable',
          editable: isEditable(state)
        };
      });

      const newShippingState = dataShippingCheckbox.map(item => {
        const status = getStatusForAction('shipping_action', item.id);
        return {
          id: item.id, checked: status === 'done' || status === 'inprogress' || status === 'new',
          disabled: status === 'disable',
          editable: isEditable(state)
        };
      });

      const newPaymentState = dataPaymentCheckbox.map(item => {
        const status = getStatusForAction('payment_action', item.id);
        return {
          id: item.id, checked: status === 'done' || status === 'inprogress' || status === 'new',
          disabled: status === 'disable',
          editable: isEditable(state)
        };
      });

      setWarehouseState(newWarehouseState);
      setShippingState(newShippingState);
      setPaymentState(newPaymentState);

    };

    updateStates(data?.state);
  }, [data?.state]);

  const getStatusForAction = (type: string, actionId: number) => {
    if (data?.task_info) {
      const task = data?.task_info?.find(item => item.type === type && item.action === actionId);
      return task ? task.status : null;
    }
    return null;
  };

  const isEditable = (state) => {
    return state === STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW ||
      state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED ||
      state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED;
  };

  const handleToggle = (stateSetter: React.Dispatch<React.SetStateAction<CheckboxState[]>>, id: number, actionType: 'warehouse' | 'shipping' | 'payment') => {
    stateSetter(prevState => {
      const newState = prevState.map(item =>
        item.id === id
          ? { ...item, checked: !item.checked }
          : item
      );
      let nameAction = `${actionType}_action`;
      data![nameAction] = newState.filter(item => item.checked).map(item => item.id);
      dataOrder![nameAction] = newState.filter(item => item.checked).map(item => item.id);

      return newState;
    });
  };

  return (
    <>
      {/* Warehouse Section */}
      <div className="flex flex-col gap-y-1">
        <span className="text-lmd font-medium mx-3">1. {t('at_warehouse')}</span>
        <div className="flex items-center gap-x-2.5 flex-wrap">
          {warehouseState?.map((item) => (
            <ItemTask
              key={item.id}
              checked={item.checked}
              label={dataWarehouseCheckbox.find(cb => cb.id === item.id)?.label || ''}
              disabled={item.disabled}
              allowToggle={item.editable && !item.disabled}
              onToggle={() => handleToggle(setWarehouseState, item.id, 'warehouse')}
            />
          ))}
        </div>
      </div>

      {/* Shipping Section */}
      <div className="flex flex-col gap-y-1">
        <span className="text-lmd font-medium mx-3">2. {t('transport')}</span>
        <div className="flex items-center gap-x-2.5 flex-wrap">
          {shippingState.map((item) => (
            <ItemTask
              key={item.id}
              checked={item.checked}
              label={dataShippingCheckbox.find(cb => cb.id === item.id)?.label || ''}
              disabled={item.disabled}
              allowToggle={item.editable && !item.disabled}
              onToggle={() => handleToggle(setShippingState, item.id, 'shipping')}
            />
          ))}
        </div>
      </div>

      {/* Payment Section */}
      <div className="flex flex-col gap-y-1">
        <span className="text-lmd font-medium mx-3">3. {t('payment')}</span>
        <div className="flex items-center gap-x-2.5 flex-wrap">
          {paymentState.map((item) => (
            <ItemTask
              key={item.id}
              checked={item.checked}
              label={dataPaymentCheckbox.find(cb => cb.id === item.id)?.label || ''}
              disabled={item.disabled}
              allowToggle={item.editable && !item.disabled}
              onToggle={() => handleToggle(setPaymentState, item.id, 'payment')}
            />
          ))}
        </div>
      </div>
    </>
  );
});

interface IProps2 {
  checked: boolean;
  label: string;
  disabled?: boolean;
  allowToggle?: boolean;
  onToggle?: () => void;
}

const ItemTask = ({ checked, label, disabled, allowToggle, onToggle }: IProps2) => {
  return (
    <div className="flex items-center">
      <button
        className={`w-7 h-7 rounded-full hover:bg-gray-100 hover:text-blue-600 flex items-center justify-center flex-none ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        disabled={disabled}
        onClick={allowToggle ? onToggle : undefined}
      >
        {checked && <IconBase icon="checkbox-outline" size={16} color="currentColor" />}
        {!checked && <IconBase icon="square" size={16} color="currentColor" />}
      </button>
      <span className="text-md text-gray-900">{label}</span>
    </div>
  );
};
