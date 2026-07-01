import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { CONTRACTS_STATUS, CONTRACTS_TYPE } from "core-model";
import { useCreateContractssContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerAnt, InputEditing, RadioGroup } from "web-components";
import { DropdownSelectContractTemplate } from "web-container";
import { DropdownPickContractSubject } from "./dropdown-pick-contract-subject/dropdown-pick-contract-subject";

interface Iprops {
    validateCallback?: (callback: () => Promise<any>) => void
}

export const InfoCreateContracts = observer(({ validateCallback }: Iprops) => {
    const { data } = useCreateContractssContext();
    const [t,] = useTranslation("contracts");

    let dataType = [
        { label: t("buy"), value: CONTRACTS_TYPE.BUY },
        { label: t("sell"), value: CONTRACTS_TYPE.SELL },
        { label: t("rule"), value: CONTRACTS_TYPE.RULE },
        { label: t("appendix"), value: CONTRACTS_TYPE.ADDENDUM },
    ]

    const dataFilter = [
        {
            id: CONTRACTS_STATUS.NEW,
            label: t('new')
        },
        {
            id: CONTRACTS_STATUS.TYPING,
            label: t('typing')
        },
        {
            id: CONTRACTS_STATUS.STILL_VALID,
            label: t('still_valid')
        },
        {
            id: CONTRACTS_STATUS.EXPIRES,
            label: t('expires')
        },
        {
            id: CONTRACTS_STATUS.CANCEL_OUTRIGHT,
            label: t('cancel')
        },
        {
            id: CONTRACTS_STATUS.CANCELED,
            label: t('reject')
        },
    ];

    return <div className=" w-full p-4 flex flex-col space-y-3">
        <div className="flex flex-row justify-between items-center">
            <div className="flex flex-row space-x-2 items-center">
                <span className=" w-[99px] text-end">{t("type_contracts")}: </span>
                <RadioGroup
                    size="xs"
                    primary
                    data={dataType}
                    value={data.type}
                    onChange={(value) => data.type = (value)}
                />
            </div>
            <div className=" flex flex-row gap-x-2">
                <span className="w-[88px] text-end whitespace-nowrap">{t("status")}:</span>
                <span>{dataFilter.find(el => el.id === data.status)?.label}</span>
            </div>
        </div>
        <div className="flex flex-row w-full gap-x-4">
            <div className=" w-1/2 flex flex-col space-y-3">
                <DropdownPickContractSubject />
                {data.isCheckValidate && data.errorChoseCustoemr && <span className="text-red-300 text-lxs">{t(data.errorChoseCustoemr)}</span>}
            </div>
            <div className=" w-1/2  flex flex-col space-y-3 text-lmd">
                <div>
                    <span className="font-medium">{t("contract_infor")}</span>
                </div>
                <div className="flex flex-col space-y-2.5">
                    <div className=" flex flex-row space-x-2 items-center">
                        <span className=" w-[100px] text-end whitespace-nowrap">{t("number")}:</span>
                        <div className="flex flex-col w-2/3 space-y-1">
                            <InputEditing
                                placeholder={t("enter_number")!}
                                value={data.contract_number}
                                onBlur={(value) => { data.contract_number = value }}
                            />
                            {data.isCheckValidate && data.errorFillContractNumber && <span className="text-red-300 text-lxs">{t(data.errorFillContractNumber)}</span>}
                        </div>
                    </div>
                    <div className=" flex flex-row space-x-2 items-center">
                        <span className=" w-[100px] text-end whitespace-nowrap">{t("date")}:</span>
                        <div className="w-1/3">
                            <DatePickerAnt
                                format='DD/MM/YYYY'
                                value={data.sign_date ? moment(data.sign_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                                onChange={(e) => { data.sign_date = e }}
                                minimumDate={moment().startOf('date')}
                                clearIcon={true}
                                className="p-0"
                            />
                        </div>
                    </div>
                    <div className=" flex flex-row space-x-2 items-center">
                        <span className="w-[88px] text-end whitespace-nowrap">{t("duration")}:</span>
                        <div className=" flex flex-row space-x-2 items-center">
                            <span className=" text-end">{t("from")}:</span>
                            <DatePickerAnt
                                clearIcon={true}
                                format='DD/MM/YYYY'
                                value={data.effect_date_from ? moment(data.effect_date_from, "YYYY-MM-DD HH:mm:ss") : undefined}
                                onChange={(e) => { data.effect_date_from = e }}
                                minimumDate={moment().startOf('date')}
                                className="p-0"
                            />
                        </div>
                        <div className="  flex flex-row space-x-2 items-center">
                            <span className=" text-end">{t("to")}:</span>
                            <DatePickerAnt
                                clearIcon={true}
                                format='DD/MM/YYYY'
                                value={data.effect_date_to ? moment(data.effect_date_to, "YYYY-MM-DD HH:mm:ss") : undefined}
                                onChange={(e) => { data.effect_date_to = e }}
                                minimumDate={moment().startOf('date').add("day", 1)}
                                className="p-0"
                            />
                        </div>
                    </div>
                    <div className=" flex flex-row gap-x-3">
                        <span className="w-[99px] text-end">{t("temp")}: </span>
                        <div className="w-2/3">
                            <DropdownSelectContractTemplate
                                type={data.type}
                                placeholder={t("choose_temp") || ""}
                                value={data.contract_template}
                                onSelect={temp => data.contract_template = temp}
                            />
                            {data.isCheckValidate && data.erroChoseTemplateContract && <span className="text-red-300 text-lxs">{t(data.erroChoseTemplateContract)}</span>}
                        </div>
                    </div>
                    <div className=" flex flex-row  gap-x-3 ">
                        <span className="w-[99px] text-end">{t("value")}: </span>
                        <div className="flex flex-col space-y-1">
                            <div className="flex flex-row space-x-2">
                                <input
                                    className="outline-none w-[150px] font-medium border-b focus: focus:border-blue-300 border-gray-100 text-right"
                                    value={currencyFormat((data.contract_value))}
                                    onChange={(e) => {
                                        data.contract_value = isNaN(currencyFormatToInt(e.target.value) as any) ? 0 : currencyFormatToInt(e.target.value)
                                    }}
                                />
                                <span>{CURRENCY_MONEY.VND}</span>
                            </div>
                            {data.isCheckValidate && data.errorFillContractValue && <span className="text-red-300 text-lxs">{t(data.errorFillContractValue)}</span>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
})