import { ShippingPartnerModel } from "core-model";
import { useCreateShippingStatusExchangeContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
interface Iprops {
    item: ShippingPartnerModel
}

export const ItemDataStatusImport = observer(({ item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('shipping_status_exchange');
    const { data } = useCreateShippingStatusExchangeContext()

    return (
        <div className="w-full flex flex-col">
            <div className="flex flex-row border border-gray-100 w-full h-9">
                <div className="flex-1 items-center flex flex-row border-r border-gray-100">
                    <span className="text-lmd font-medium pl-2">{t("code")}</span>
                </div>
                <div className=" flex-[2] items-center flex flex-row">
                    <span className="text-lmd font-medium pl-2">{t("shipping_status")}</span>
                </div>
            </div>
            {data.dataImportFromExcell?.map((item, index) => (
                <div key={index} className="w-full flex flex-row border-b border-x border-gray-100 h-9">
                    <div className="flex-1 items-center flex flex-row border-r border-gray-100">
                        <input
                            className="outline-blue-300 w-full h-full px-2"
                            value={item.tracking_code || ""}
                            onChange={(e) => item.tracking_code = e.target.value}
                        />
                    </div>
                    <div className=" flex-[2] items-center flex flex-row">
                        <input
                            className="outline-blue-300  h-full w-full px-2"
                            value={item.name}
                            onChange={(e) => item.name = e.target.value}
                        />
                    </div>
                </div>
            ))}
        </div>
    )
})