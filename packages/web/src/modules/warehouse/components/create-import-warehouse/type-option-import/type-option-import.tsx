import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Controller, useForm } from "core-common";
import { useCreateImportWarehousesContext } from "core-modules";
import { IMPORT_TYPE, ValidateSelectImportPurposeType } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { WapperFocus } from "web-components";
import { OptionImportPack } from "./option-import-pack";
import { OptionImportPeriodical } from "./option-import-periodical";
import { OptionImportTransition } from "./option-import-transition";

const resolver = classValidatorResolver(ValidateSelectImportPurposeType)

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

let validateSelectVendor = async () => {
    return true
}

export const TypeOptionImport = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();
    const [clearrErrorVendor, setClearErrorVendor] = useState(false)

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<ValidateSelectImportPurposeType>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    const setValidateSelectVendor = useCallback(async (value) => {
        validateSelectVendor = value
    }, [])


    const checkSelectVendor = async () => {
        if (await validateSelectVendor()) {
            setClearErrorVendor(true)
            return true
        }
        setClearErrorVendor(false)
        return false
    }

    const onClear = useCallback(async () => {
        return clearError();
    }, [clearError]);

    const onCheck = useCallback(async () => {
        let check1 = await check()
        let check2 = true
        if (data.type == IMPORT_TYPE.IMPORT_PERIODICAL) {
            check2 = await checkSelectVendor()
        }
        if (check1 && check2) {
            return true
        } else {
            return false
        }

    }, [check]);

    useEffect(() => {
        if (props.checkValidateCallBack) {
            props.checkValidateCallBack(onCheck);
        }
        return () => {
            if (props.checkValidateCallBack)
                props.checkValidateCallBack(async () => { return true });
        }
    }, [check])

    useEffect(() => {
        if (props.clearErrorCallBack) {
            onClear();
        }
    }, [props.clearErrorCallBack])

    useEffect(() => {
        reset(data)
    }, [data])

    const dataPlace = [
        {
            key: 1,
            label: t('periodical'),
            type: IMPORT_TYPE.IMPORT_PERIODICAL
        },
        {
            key: 2, label: t('transition'),
            type: IMPORT_TYPE.TRANSITION
        },
        {
            key: 3, label: t('import_rollback'),
            type: IMPORT_TYPE.IMPORT_ROLLBACK,
        },
        {
            key: 4, label: t('import_pack'),
            type: IMPORT_TYPE.IMPORT_PACK,
        },
        {
            key: 5, label: t('import_other'),
            type: IMPORT_TYPE.OTHER,
        },
    ]

    return (
        <div className="w-full flex flex-col ">
            <span className="text-black font-medium">{t("option_import")}:</span>
            <div className="flex flex-col">
                {dataPlace.map((item, index) =>
                    <div key={index}>
                        <WapperFocus className='' isFocus={errors.type?.errorFocus}>
                            <Controller
                                errorFocus={5}
                                control={control}
                                name={"type"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <button
                                        onClick={() => {
                                            onChange(item.type)
                                        }}
                                        disabled={(data?.step !== 1) ? true : false}
                                        className="flex items-center h-7 justify-start space-x-2" key={index}>
                                        {item.type !== value ?
                                            <Icon path={mdiRadioboxBlank}
                                                size={"16px"} color={Colors.gray[700]}
                                            />
                                            :
                                            <Icon path={mdiRadioboxMarked}
                                                size={"16px"} color={Colors.blue[600]}
                                            />
                                        }
                                        <span className="text-black text-lmd">{item.label}</span>
                                    </button>
                                }}
                            />
                        </WapperFocus>

                        {item.type === data.type && data.type === IMPORT_TYPE.IMPORT_PERIODICAL &&
                            <OptionImportPeriodical checkValidateCallBack={setValidateSelectVendor} clearErrorCallBack={clearrErrorVendor} />
                        }
                        {item.type === data.type && data.type === IMPORT_TYPE.TRANSITION &&
                            <OptionImportTransition />
                        }
                        {item.type === data.type && data.type === IMPORT_TYPE.IMPORT_ROLLBACK &&
                            <div></div>
                        }
                        {item.type === data.type && data.type === IMPORT_TYPE.IMPORT_PACK &&
                            <OptionImportPack />
                        }
                        {item.type === data.type && data.type === IMPORT_TYPE.OTHER &&
                            <div></div>
                        }
                    </div>
                )}
            </div>
            {errors.type?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.type?.message)}</span>}
        </div>
    );
})