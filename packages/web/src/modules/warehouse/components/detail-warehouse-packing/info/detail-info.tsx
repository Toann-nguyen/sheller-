import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { Info } from "./info";
import { Option } from "./option";
import { DetailPurpose } from "./purpose";

interface IProps {
}

export const DetailInfo = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('packing_warehouse', { keyPrefix: 'create_packing' });

    return <div className="w-full relative py-3">
        <div className="w-full min-h-[204px] flex flex-row pl-12">
            <Info />
            <Option />
            <DetailPurpose />
        </div>
        <div className="w-full flex items-center space-x-2 mt-2 px-2">
            <span className="text-lmd font-medium text-gray-900">{t("upload_packing_file")}</span>
            <div className="space-x-1">
                <IconBase icon="add-outline" size={"14px"} color={Colors.blue[400]} />
                <span className="text-lxs text-blue-400">{t("upload")}</span>
            </div>
        </div>
    </div>
})
