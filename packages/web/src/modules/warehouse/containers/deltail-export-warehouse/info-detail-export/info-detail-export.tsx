import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { DetailOptionOfPurpose } from "../detail-export-option-purpose";
import { DetailExportPurpose } from "../detail-export-purpose";
import { InformationpDetailExport } from "../infomation-detail-export";

interface IProps {
}

export const InfoDetailExport = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    return (
        <div className="w-full flex flex-col relative border-b">
            <div className="w-full min-h-[204px] flex flex-row py-2">
                <InformationpDetailExport />
                <div className="basis-1/3 flex flex-col px-4">
                    <span className="font-medium text-md mb-[6px]">{t("export_purpose")}</span>
                    <DetailExportPurpose />
                </div>
                <DetailOptionOfPurpose />
            </div>
        </div >
    );
})