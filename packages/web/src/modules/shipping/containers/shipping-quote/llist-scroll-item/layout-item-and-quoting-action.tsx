import { Spin } from "antd";
import { ShippingQuotesContext, ShippingQuotesContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ListItemReadyScrenn } from "./list-item-ready-screen";
import { QoutingActionScreen } from "./quoting-action-screen";

export const LayoutItemForQouting = observer(() => {
    const { loading, data } = useContext(
        ShippingQuotesContext
    ) as ShippingQuotesContextType
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });

    return (
        <div className="h-full flex flex-row relative" style={{ minWidth: 0 }}>
            <div className="overflow-y-auto absolute top-0 w-full h-full flex flex-row">
                {
                    !loading && data.length > 0 &&
                    <>
                        <ListItemReadyScrenn />
                        <QoutingActionScreen />
                    </>
                }
                {!loading && data.length == 0 &&
                    <div className="flex flex-col w-full items-center justify-center">
                        <IconBase icon="product-outline" color={Colors.gray[300]} size={100} />
                        <span className="text-gray-500 text-lg">{t("emty_package")}</span>
                    </div>
                }
                {loading &&
                    <div className="min-w-[440px] w-full h-full opacity-100 absolute left-0 right-0 bottom-0 top-0 z-50
                                    flex justify-center items-center flex-col"
                        style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                        <Spin />
                        <span>Loading...</span>
                    </div>
                }
            </div>
        </div >
    )
})