import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { IsEnum } from "class-validator";
import { Controller, useForm } from "core-common";
import { PACKING_WAREHOUSE_STATUS, WAREHOUSE_PACKING_TYPE } from "core-model";
import { useCreatePackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { PoppuseCombo } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/popuse/popuse-combo";
import { PoppuseNewProduct } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/popuse/popuse-new-product";
import { RadioGroup } from "web-components";
class PackingOptionObject {
    @IsEnum(WAREHOUSE_PACKING_TYPE, { message: "error_option_packing" })
    type?: WAREHOUSE_PACKING_TYPE;
}
const resolver = classValidatorResolver(PackingOptionObject)
interface IProps {
    checkValidateCallBack: (calback: () => Promise<boolean>) => void;
}

export const OptionPacking = observer(({ checkValidateCallBack }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { data } = useCreatePackingWarehousesContext();

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<PackingOptionObject>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })
    const onCheck = useCallback(async () => {
        let check1 = await check();
        if (check1) {
            return true;
        } else {
            return false
        }
    }, [check]);
    useEffect(() => {
        checkValidateCallBack(onCheck);
    }, [])

    useEffect(() => {
        if (!data.isValidation)
            clearError()
    }, [data.isValidation])

    const listPurpose = [
        { value: WAREHOUSE_PACKING_TYPE.ORDER, label: t("order") },
        {
            value: WAREHOUSE_PACKING_TYPE.COMBO, label: t("to_combo"),
            children: data.type === WAREHOUSE_PACKING_TYPE.COMBO && <PoppuseCombo />
        },
        {
            value: WAREHOUSE_PACKING_TYPE.NEW_PRODUCT, label: t("new_product"),
            children: data.type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT && <PoppuseNewProduct />
        },
        { value: WAREHOUSE_PACKING_TYPE.OTHER, label: t("other") }
    ]

    return <div className="flex flex-col w-1/3 px-4">
        <span className="font-medium text-md mb-[6px]">{t("packing_purpose")}</span>
        <Controller
            errorFocus={1}
            control={control}
            name="type"
            render={({ field: { value, onChange } }) => <RadioGroup disabled={data?.step !== PACKING_WAREHOUSE_STATUS.STATUS_NEW}
                primary
                vertical
                data={listPurpose}
                value={value ? value : undefined}
                onChange={(value) => {
                    if (value === WAREHOUSE_PACKING_TYPE.OTHER) {
                        return window.alert('Tính năng này đang phát triển')
                    }
                    onChange(value)
                }}

            />
            }
        />
        {errors.type?.message && <div className="text-red-300 text-sm px-2">{t(errors.type?.message)}</div>}
    </div>
})