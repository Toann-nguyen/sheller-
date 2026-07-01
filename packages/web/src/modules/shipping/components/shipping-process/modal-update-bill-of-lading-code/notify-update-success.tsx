import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const NotifyUpdateSucess = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    let itemNotHasBillOfLading = [1, 2, 3]
    return (
        <div className="flex-1 flex flex-col py-3 space-y-2">
            <div className="w-full flex flex-col items-center justify-center space-y-3">
                <div className="flex-row space-x-1 items-center">
                    <IconBase
                        icon="complete"
                        size={22}
                        color={Colors.green[400]}
                    />
                    <span className="text-llg font-medium">{t("success")}</span>
                </div>
                <span className="text-md font-medium">{t("update_transport_code_success", { package: 3 })}</span>
            </div>
            {/* <div>
                {[1, 2, 3].map((item, index) => (
                    <ItemNotHasBillOfLadingCode />
                ))}
            </div> */}
        </div>
    )
})