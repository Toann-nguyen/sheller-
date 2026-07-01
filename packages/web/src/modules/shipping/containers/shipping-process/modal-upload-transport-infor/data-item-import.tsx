import { useManagementShippingProcessContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemImport } from "./item-import";

export const DataItemImport = observer(({ }) => {
    const { dataShippingProcess } = useManagementShippingProcessContext()
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' },);

    return (
        <div className="flex flex-col w-full px-4">
            <div className="flex flex-row w-full font-medium text-lg py-2">
                <div className="w-4/12">
                    <span>{t("first_indexing")}</span>
                </div>
                <div className="w-4/12">
                    <span>{t("merge_with_field")}</span>
                </div>
                <div className="w-4/12">
                    <span>{t("sample_data")}</span>
                </div>
            </div>
            {dataShippingProcess?.dataHeader?.map((item, index) =>
                <ItemImport item={item} key={index} index={index} />
            )}
        </div>
    );
})
