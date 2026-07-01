import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, useForm } from "core-common";
import { useCreateExportWarehousesContext } from "core-modules";
import { ValidateFilInoformationOWithEachPurposeObject } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { DatePickerAnt } from "web-components";
import { SelectCreatorOrderWarehouseContainer } from "web-container";


const resolver = classValidatorResolver(ValidateFilInoformationOWithEachPurposeObject)
interface Iprop {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

export const OptionOfExportToFix = observer((props: Iprop) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext();
    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<ValidateFilInoformationOWithEachPurposeObject>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    const onClear = useCallback(() => {
        return clearError()
    }, [clearError])

    const onCheck = useCallback(async () => {
        let check1 = await check();
        if (check1) {
            return true;
        } else {
            return false
        }
    }, [check]);

    useEffect(() => {
        if (props.checkValidateCallBack) {
            props.checkValidateCallBack(onCheck)
        }
        return () => {
            if (props.checkValidateCallBack) {
                props.checkValidateCallBack(async () => { return true })
            }
        }
    }, [props.checkValidateCallBack])


    useEffect(() => {
        if (props.clearErrorCallBack) {
            onClear()
        }
    }, [props.clearErrorCallBack])


    return (
        <div className="flex flex-col px-4 space-y-2" onClick={(e) => e.stopPropagation()}>
            <span className="text-black font-medium">{t("info_fix")}</span>
            <div className="flex flex-row space-x-2">
                <span className="flex-none">{t("receiver")}</span>
                <div className="flex flex-col space-y-1">
                    <Controller
                        errorFocus={1}
                        control={control}
                        name={"receive_by"}
                        render={({ field: { onChange, onBlur, value } }) => {
                            return <SelectCreatorOrderWarehouseContainer
                                label={t('select_person') || ''}
                                placeholder={t('enter_search_staff') || ''}
                                onSelect={(item) => onChange(item)}
                                id={value?.id}
                                disabled={data?.step !== 1}
                                warehouse_id={data.warehouse?.id}
                            />
                        }}
                    />
                    {errors.receive_by?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.receive_by?.message)}</span>}
                </div>


            </div>
            <div className="flex flex-row space-x-2">
                <span className="flex-none">{t("packing_due_date")}</span>
                <div className="flex flex-col space-y-1">
                    <div className="w-full">
                        <Controller
                            errorFocus={1}
                            control={control}
                            name={"receive_due_date"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <DatePickerAnt
                                    placeholder={t('select_date') || ''}
                                    format='DD/MM/YYYY'
                                    minimumDate={moment().startOf('date')}
                                    value={value ? moment(value) : undefined}
                                    onChange={(value) => onChange(value?.toString())}
                                    // disableDate='before'
                                    disabled={data?.step !== 1}
                                    className="p-0"
                                />
                            }}
                        />
                    </div>
                    {errors.receive_due_date?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.receive_due_date?.message)}</span>}
                </div>
            </div>
            <div className="flex flex-col">
                <span className="flex-none">{t("notes")}</span>
                <textarea
                    className='border border-gray-200 outline-none w-full h-20 px-3 py-[10px] resize-none'
                    placeholder={t('notes') || ''}
                    value={data.notes || ''}
                    onChange={(e) => (data.notes = e.target.value)}
                    disabled={data?.step !== 1}
                />
            </div>
        </div>

    )
})