import { IOrderDetailV3, WAREHOUSE_PROCESSING_STATE } from "core-server";
import { makeAutoObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

class DataCreateModalProcessOrderModel {
  @observable id?: string = "";
  @observable warehouse_action: number[] = [];
  @observable payment_action: number[] = [];
  @observable shipping_action: number[] = [];
  @observable err_warehouse?: string = "";
  @observable err_payment?: string = "";
  @observable err_shipping?: string = "";
  constructor() {
    makeAutoObservable(this);
  }
}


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

export const ListActionProcessingOrderWarehouseLabel = observer(({ data, dataOrder }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" });
  const dataWarehouseCheckbox = [
    { id: 1, label: t("check"), type: 'warehouse_action' },
    { id: 2, label: t("packing"), type: 'warehouse_action' },
    { id: 3, label: t("export"), type: 'warehouse_action' },
    { id: 4, label: t("notes_packages"), type: 'warehouse_action' },
    { id: 5, label: t("receiver_warehouse"), type: 'warehouse_action' },
  ];

  const getStatusForAction = (type: string, actionId: number) => {
    if (data?.task_info) {
      const task = data?.task_info?.find(item => item.type === type && item.action === actionId);
      return task ? task.status : null;
    }
    return null;
  };

  const isEditable = (state) => {
    return state === WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_WAITING;
  };

  const [warehouseState, setWarehouseState] = useState<CheckboxState[]>([]);

  useEffect(() => {
    const updateStates = (state) => {
      const newWarehouseState = dataWarehouseCheckbox.map(item => {
        const status = getStatusForAction('warehouse_action', item.id);
        const isTaskAction = data?.task_info?.some(task => task.action === item.id && task.type === item.type);

        return {
          id: item.id,
          checked: status === 'done' || status === 'inprogress' || status === 'new',
          disabled: isTaskAction || status === 'disable', // Disable if it's a task action
          editable: isEditable(state),
        };
      });

      setWarehouseState(newWarehouseState);
    };

    updateStates(data?.warehouse_processing_state);
  }, [data?.warehouse_processing_state]);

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
              allowToggle={!item.disabled} // Allow toggle only if not disabled
              onToggle={() => { item.editable && handleToggle(setWarehouseState, item.id, 'warehouse') }}
              color={item.disabled ? 'text-gray-500' : 'text-blue-600'} // Set color based on status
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
  color: string; // Added color prop
}

const ItemTask = ({ checked, label, disabled, allowToggle, onToggle, color }: IProps2) => {
  return (
    <div className="flex items-center">
      <button
        className={`w-7 h-7 rounded-full hover:bg-gray-100 hover:text-blue-600 flex items-center justify-center flex-none ${disabled ? 'cursor-not-allowed' : ''} ${color}`}
        disabled={disabled}
        onClick={allowToggle ? onToggle : undefined}
      >
        {checked && <IconBase icon="checkbox-outline" size={16} color="currentColor" />}
        {!checked && <IconBase icon="square" size={16} color="currentColor" />}
      </button>
      <span className={`text-md`}>{label}</span> {/* Apply color to label */}
    </div>
  );
};
