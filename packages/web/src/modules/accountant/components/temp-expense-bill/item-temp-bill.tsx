import { currencyFormat } from "core-common";
import { ExpenditureType, POPUP_CREATE_EXPENDITURE_TYPE, SpendingPlanModel } from "core-model";
import { useManagementExpenditureBillsContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";

interface IProps {
    item: SpendingPlanModel
    index: number
}

export const ItemTempExpenseBill = observer(({ item, index }: IProps) => {
    const { setCreateOrUpdate, setItemUpdate, setActiveOpenScreen } = useManagementExpenditureBillsContext()
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const dataFilter = [
        {
            id: ExpenditureType.UNPAY,
            label: t('not_yet_done'),
        },
        {
            id: ExpenditureType.OVERDUE,
            label: t('overdue'),
        },
        {
            id: ExpenditureType.DONE,
            label: t('done'),
        },
    ]

    const handleUpdateItem = () => {
        setCreateOrUpdate(true)
        setActiveOpenScreen(POPUP_CREATE_EXPENDITURE_TYPE.TEMP_BILL)
        setItemUpdate(item)
    }

    const checkShowAction = () => {
        if (item.status == ExpenditureType.UNPAY || item.status == ExpenditureType.OVERDUE) {
            return true
        }
        if (item.status == ExpenditureType.DONE) {
            return true
        }
        return false
    }

    return (
        <div className="flex flex-row h-[44px] w-full bg-platinum-100 items-center group hover:shadow-md hover:z-10 text-lmd">
            <div className="w-14 flex flex-none px-3">{index + 1}</div>
            <div className="w-[15%] flex-none px-3">{moment(item.created_at).format("DD/MM/YYYY")}</div>
            <div className="w-[15%] flex-none px-3 ">{currencyFormat(Number(item.amount))}</div>
            <div className="w-[20%] flex-none px-3 ">{item.receiver_name}</div>
            <div className="w-[15%] flex-none px-3 ">{dataFilter.find(el => el.id == item.status)?.label}</div>
            {checkShowAction() && <div className="w-[15%] invisible flex-none px-3 space-x-2 cursor-pointer
                group-hover:visible"
                onClick={() => {
                    handleUpdateItem()
                }}
            >
                <span className="text-blue-400">{t("update")}</span>
            </div>}
        </div>
    )
})
