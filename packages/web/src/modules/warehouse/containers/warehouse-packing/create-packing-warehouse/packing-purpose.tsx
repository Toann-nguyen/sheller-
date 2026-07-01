import { WAREHOUSE_PACKING_TYPE } from "core-model";
import { useCreatePackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ListOrderPacking } from "./list-purpose/list-order-packing";

interface IProps {
  checkValidateCallBack: (calback: () => Promise<boolean>) => void;
}

export const PackingPurpose = observer(({ checkValidateCallBack }: IProps) => {
  const { data } = useCreatePackingWarehousesContext();
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });

  const onCheck = async () => {
    if (data.type === WAREHOUSE_PACKING_TYPE.ORDER) {
      if (data.order_selected.length > 0) {
        return true;
      } else {
        return false
      }
    } else return true;
  }

  useEffect(() => {
    checkValidateCallBack(onCheck)
  }, [])

  return <div className="w-1/3 pr-4">
    {data.type == WAREHOUSE_PACKING_TYPE.ORDER && data.step === 1 &&
      <>
        <ListOrderPacking />
        {data.isValidation && data.order_selected.length === 0 &&
          <span className="text-sm text-red-300">{t('error_order')}</span>
        }
      </>
    }
    {data.type == WAREHOUSE_PACKING_TYPE.ORDER && data.step !== 1 &&
      <>
        <span className="font-medium">{t("order_reference")} ({data.order_selected.length})</span>
        <div className="py-2">
          {data.order_selected.map((item, index) =>
            <div className="flex flex-col justify-center space-y-1 border-b py-1 px-3">
              <span className="text-lmd font-medium text-black">#{item.code}</span>
              <span className="text-lxs">{t("created_at")}: {moment(item.created_at).format('DD/MM/YYYY')}</span>
            </div>
          )}
        </div>
      </>
    }
  </div>
})
