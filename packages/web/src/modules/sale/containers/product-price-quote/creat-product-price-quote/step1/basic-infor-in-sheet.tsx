import { CONTRACTS_STATUS, CONTRACTS_TYPE } from "core-model";
import { useCreateProductPriceQuotesContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerAnt, InputEditing } from "web-components";
import { DropdownPickSubject } from "../dropdown-pick-subject";

interface Iprops {
    validateCallback?: (callback: () => Promise<any>) => void
}

export const BasicInforInSheet = observer(({ validateCallback }: Iprops) => {
    const { data } = useCreateProductPriceQuotesContext();
    const [t,] = useTranslation("product_price_quote", { keyPrefix: "create" });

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

    return <div className=" w-full p-4 flex flex-row gap-x-4">
        <div className=" w-1/2  ">
            <DropdownPickSubject />
            {data.isCheckValidate && data.error_customer && <span className="text-red-300 text-lxs">{t(data.error_customer)}</span>}
        </div>
        <div className=" w-1/2  flex flex-col space-y-4 ">
            <div className="w-full flex flex-col space-y-1">
                <div className=" flex flex-row space-x-2 items-start">
                    <span className=" w-[100px] text-end">{t("quotation_number")}</span>
                    <div className="flex flex-col space-y-1 w-1/3">
                        <InputEditing
                            value={data.name}
                            onChange={(value) => { data.name = value }}
                        />
                        {data.isCheckValidate && data.error_name && <span className="text-red-300 text-lxs">{t(data.error_name)}</span>}

                    </div>
                </div>
                <div className=" flex flex-row space-x-2 items-center">
                    <span className=" w-[100px] text-end">{t("quotation_date")}</span>
                    <div className="w-1/3">
                        <DatePickerAnt
                            format='DD/MM/YYYY'
                            value={data.start_date ? moment(data.start_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                            onChange={(e) => { data.start_date = e }}
                            minimumDate={moment().startOf('date')}
                            clearIcon={true}
                            className="p-0"
                        />
                    </div>
                </div>
                <div className=" flex flex-row space-x-2 items-center">
                    <span className=" w-[100px] text-end">{t("value_to")}</span>
                    <div className="w-1/3">
                        <DatePickerAnt
                            format='DD/MM/YYYY'
                            value={data.end_date ? moment(data.end_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                            onChange={(e) => { data.end_date = e }}
                            minimumDate={moment(data.start_date).startOf('date')}
                            clearIcon={true}
                            className="p-0"
                        />
                    </div>
                </div>
            </div>
        </div>
    </div>
})