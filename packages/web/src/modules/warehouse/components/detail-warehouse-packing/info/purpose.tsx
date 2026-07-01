import { WAREHOUSE_PACKING_TYPE } from "core-model";
import { useDetailPackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DetailListOrderPacking } from "./detail-list-in-purpose";

interface IProps {

}

export const DetailPurpose = observer(({  }: IProps) => {
    const { detail } = useDetailPackingWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });

    return <div className="w-1/3 pr-4">
        {detail.type == WAREHOUSE_PACKING_TYPE.ORDER && detail.step === 1 &&
            <>
                <DetailListOrderPacking />
                {detail.isValidation && detail.order_selected.length === 0 &&
                    <span className="text-sm text-red-300">{t('error_order')}</span>
                }
            </>
        }
        {detail.type == WAREHOUSE_PACKING_TYPE.ORDER && detail.step !== 1 &&
            <>
                <span className="font-medium">{t("order_reference")} ({detail.order_selected.length})</span>
                <div className="py-2">
                    {detail.order_selected.map((item, index) =>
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
