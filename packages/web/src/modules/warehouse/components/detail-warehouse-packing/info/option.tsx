import { WAREHOUSE_PACKING_TYPE } from "core-model";
import { useDetailPackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { RadioGroup } from "web-components";
import { DetailPoppuseCombo } from "./option-popruse/poppuse-combo";
import { DetailPoppuseNewProduct } from "./option-popruse/poppuse-new-product";

interface IProps {
}

export const Option = observer(({  }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { detail } = useDetailPackingWarehousesContext();
    const listPurpose = [
        { value: WAREHOUSE_PACKING_TYPE.ORDER, label: t("order") },
        {
            value: WAREHOUSE_PACKING_TYPE.COMBO, label: t("to_combo"),
            children: detail.type === WAREHOUSE_PACKING_TYPE.COMBO && <DetailPoppuseCombo />
        },
        {
            value: WAREHOUSE_PACKING_TYPE.NEW_PRODUCT, label: t("new_product"),
            children: detail.type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT && <DetailPoppuseNewProduct />
        },
        { value: WAREHOUSE_PACKING_TYPE.OTHER, label: t("other") }
    ]
    return <div className="flex flex-col w-1/3 px-4">
        <span className="font-medium text-md mb-[6px]">{t("packing_purpose")}</span>
        <RadioGroup
            disabled
            primary
            vertical
            data={listPurpose}
            value={detail.type}
        />
    </div>
})