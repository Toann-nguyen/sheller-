import { useDetailOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const TabTransaction = observer(() => {
    const [t, i18n, ready] = useTranslation("sale-order-detail")
    const { data, loading } = useDetailOrderContext();
    return <div className=" flex flex-col">
        <div className=" font-medium flex flex-row w-full p-3 bg-gray-50">
            <span className=" w-1/12 ">{t("time")}</span>
            <span className=" w-2/12 ">{t("content")}</span>
            <span className=" w-1/5 ">{t("account")}</span>
            <span className=" w-2/12 ">{t("first_transaction")}</span>
            <span className=" w-2/12 ">{t("befor_transaction")}</span>
            <span className=" w-2/12 ">{t("implementer")}</span>
            <span className=" w-1/12 ">{t("submitter")}</span>
        </div>
        {/* {[1, 2, 3].map((item) => <Item item={item} key={Math.random()} />)} */}
        <div className="w-full h-[200px] flex items-center justify-center">
            <span>{t("not_data")}</span>
        </div>

    </div>
})

interface IProps {
    item: any
}
const Item = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation("sale-order-detail")

    return <div className=" flex flex-row w-full p-3 ">
        <span className=" w-1/12 ">20/10/2023</span>
        <span className=" w-2/12 ">PTT202303020001</span>
        <span className=" w-1/5 ">04855742801 - TP Bank</span>
        <span className=" w-2/12 ">100.000.000</span>
        <span className=" w-2/12 ">110.000.000</span>
        <span className=" w-2/12 ">Nghia Tran</span>
        <span className=" w-1/12 ">Lê Tuấn Khải</span>
    </div>

})