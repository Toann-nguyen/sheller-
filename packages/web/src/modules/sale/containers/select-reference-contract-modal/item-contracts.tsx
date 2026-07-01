import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { CONTRACTS_TYPE, ContractsModel } from "core-model";
import { useProcessingDetailOrderV3Context } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase } from "web-components";

interface IProps {
    item: ContractsModel
    context?: any
}

export const ItemReferenceContract = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation("contracts")
    const [check, setCheck] = useState<boolean>(false);
    const { data, loading } = useProcessingDetailOrderV3Context();

    const handleChange = useCallback((item) => {
        let index = data?.selected_contracts?.findIndex(x => x.id === item.id)
        if (index !== -1) {
            data!.selected_contracts = data?.selected_contracts?.filter(x => x.id !== item.id)
        } else {
            data!.selected_contracts = [...data?.selected_contracts!, item]
        }
    }, [data?.selected_contracts])


    return <div className="min-h-[86px] bg-white justify-between hover:shadow-md w-full px-3 pb-3 pt-2 flex-row flex group2 text-gray-700">
        <div className="w-2/3 flex flex-row items-start gap-1">
            <CheckBox
                size="md"
                onChange={() => handleChange(item)}
                primary
                checked={data?.selected_contracts?.findIndex(x => x.id === item.id) !== -1}
            />
            <div className="w-full flex flex-col ">
                <div
                    className=" text-llg font-medium text-start py-1">
                    #{item.contract_number}
                </div>
                <div className="">
                    {item.contract_customer_serialized_data?.address && <div className=" space-x-1 flex flex-row items-center">
                        <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
                        <span>{t("address")}:  {item.contract_customer_serialized_data?.address}</span>
                    </div>}
                    <div className=" flex flex-row w-full ">
                        <div className=" w-1/2 ">
                            <div className=" space-x-1 flex flex-row items-center">
                                <IconBase icon="product-outline" size={16} color={Colors.gray[700]} />
                                <span>{t("effect")}: {t("from")} {moment(item.start_date).format("DD/MM/YYYY")} {t("to")} {moment(item.end_date).format("DD/MM/YYYY")}</span>
                            </div>
                            <div className=" space-x-1 flex flex-row items-center">
                                <IconBase icon="pricing-outline" size={16} color={Colors.gray[700]} />
                                <span>{t("value")}: {currencyFormat(item.contract_value)} {CURRENCY_MONEY.VND} </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="w-1/6 h-full flex items-center justify-end">
            <span className=" ">{t("contract")} </span>
            <span className="pl-1 lowercase ">
                {item.contract_type == CONTRACTS_TYPE.BUY && t("buy")}
                {item.contract_type == CONTRACTS_TYPE.SELL && t("sell")}
                {item.contract_type == CONTRACTS_TYPE.RULE && t("rule")}
                {item.contract_type == CONTRACTS_TYPE.OTHER && t("other")}
                {item.contract_type == CONTRACTS_TYPE.ADDENDUM && t("addendum")}
            </span>
        </div>
    </div>
})