import { useImportContactsContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemImport } from "./item-import";

export const DataItemImport = observer(({ }) => {
    const { data } = useImportContactsContext()
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'import_contact' },);
    const { cacheStore } = useCoreStores();
    return (
        <div className="flex flex-col w-full">
            <div className="flex flex-row w-full font-medium text-lg py-2">
                <div className="w-3/12">
                    <span>{t("header")}</span>
                </div>
                <div className="w-4/12">
                    <span>{t("merge_with_field")}</span>
                </div>
                <div className="w-4/12">
                    <span>{t("sample_data")}</span>
                </div>
                <div className="w-2/12 flex items-center justify-center">
                    <span>{t("check")}</span>
                </div>
            </div>
            {data?.dataHeader?.map((item, index) =>
                <ItemImport item={item} key={index} index={index} listFields={JSON.parse(JSON.stringify(cacheStore.fieldImportContact))} />
            )}
        </div>
    );
})
