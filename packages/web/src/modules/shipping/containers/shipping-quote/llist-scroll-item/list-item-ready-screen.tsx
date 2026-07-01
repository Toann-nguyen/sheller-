import { useManagementShippingQuotesContext } from "core-modules";
import { ShippingPartnerExtend } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemReadyToSetQuote } from "src/modules/shipping/components/shipping-quotes/item-ready-to-set-qoute";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const ListItemReadyScrenn = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "shipping_process_and_quoting" });
    // const { data, isCreate } = useContext(
    //     ShippingQuotesContext
    // ) as ShippingQuotesContextType
    const { dataShippingQuotes } = useManagementShippingQuotesContext()
    const addPartnerToQuotingScreen = () => {
        let newShippingPartner = new ShippingPartnerExtend()
        newShippingPartner.is_integrated = 0
        dataShippingQuotes.shippingPartnerIntergrated = [newShippingPartner, ...dataShippingQuotes.shippingPartnerIntergrated]
    }

    return (
        <div className="w-[450px] sticky left-0 flex-none z-10">
            <div className="w-full h-[96px] space-y-1 p-3 z-10 border-b border-r bg-white border-gray-100">
                <div className="w-full flex justify-end">
                    <button
                        onClick={() => {
                            addPartnerToQuotingScreen()
                        }}
                    >
                        <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                    </button>
                </div>
                <span onClick={() => {
                }}
                    className="text-lxl font-medium">{t("get_prive_quote")}</span>
            </div>
            <div className="flex flex-col w-full bg-white">
                {dataShippingQuotes.dataOrderToQuoting.map((item, index) =>
                    <ItemReadyToSetQuote key={index} item={item} />
                )}
            </div>
        </div>
    )
})