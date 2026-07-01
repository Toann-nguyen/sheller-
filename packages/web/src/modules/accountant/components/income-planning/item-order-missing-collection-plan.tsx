import { currencyFormat } from "core-common";
import { OrderPlanDetailProvider } from "core-modules";
import { IOrderRefbyIncomePlan } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalOrderDetail } from "../../containers/revenue/order/modal-detail-order/modal-detail-order";

interface IProps {
    item: IOrderRefbyIncomePlan
    index: number
}

export const ItemOrderMissingColectionPlan = observer(({ item, index }: IProps) => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const [activeModal, setActiveModdel] = useState(false)
    const modalRef = useRef<any>(null)

    return (
        <div className="flex flex-row h-[44px] w-full bg-platinum-100 items-center group hover:shadow-md hover:z-10 text-lmd">
            <div className="w-14 flex flex-none px-3">{index + 1}</div>
            <div className="w-[15%] flex-none px-3 text-blue-500 font-medium">
                <button onClick={() => {
                    setActiveModdel(true)
                }}>#{item.code}</button>
            </div>
            <div className="w-[15%] flex-none px-3">{moment(item.created_at).format("DD/MM/YYYY")}</div>
            <div className="w-[15%] flex-none px-3 ">{currencyFormat(item.collected_amount)}</div>
            <div className="w-[15%] flex-none px-3 ">{currencyFormat((item.value_total! - item.expected_amount!))}</div>
            <div className="w-[20%] flex-none px-3 ">{item.buyer_name}</div>
            <div className="w-[15%] text-right invisible flex-none px-3 space-x-2 cursor-pointer
                group-hover:visible"
                onClick={() => {
                    setActiveModdel(true)
                }}
            >
                <IconBase icon="add-outline" color={Colors.blue[400]} size={14} />
                <span className="text-blue-400">{t("add_planning")}</span>
            </div>
            {activeModal && <OrderPlanDetailProvider id={item.id!}>
                <ModalOrderDetail
                    openModal={activeModal}
                    onCloseModal={(value) => setActiveModdel(value)}
                />
            </OrderPlanDetailProvider>}

        </div>
    )
})
