import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const AddFileContainer = () => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });

    return (
        <div className="w-full flex flex-row items-center justify-start h-[44px] px-3 py-3 space-x-2 border-b-[1px] border-gray-100">
            <span className="text-lmd text-gray-900">{t("upload_inventory_file")}</span>
            <div className="space-x-1">
                <IconBase icon="add-outline" size={"14px"} color={Colors.blue[400]} />
                <span className="text-lxs text-blue-400">{t("upload")}</span>
            </div>
        </div>
    );
}