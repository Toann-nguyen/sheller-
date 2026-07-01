import { useDetailExportContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
interface Iprop {
}

export const DetailOptionToPacking = observer((props: Iprop) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailExportContext()
    return (
        <div className="flex flex-col px-4 space-y-2" onClick={(e) => e.stopPropagation()}>
            <span className="text-black font-medium">{t("info_packing")}</span>
            <div className="flex flex-row space-x-2">
                <span className="flex-none">{t("receiver")}: </span>
                <div className="flex flex-col space-y-1">
                    <span>{detail.receive_by?.fullname}</span>
                </div>
            </div>
            <div className="flex flex-row space-x-2">
                <span className="flex-none">{t("packing_due_date")}</span>
                <div className="flex flex-col space-y-1">
                    {moment(detail.packing_due_date).format('DD/MM/YYYY')}
                </div>
            </div>
            <div className="flex flex-col">
                <span className="flex-none">{t("notes")}</span>
                <span className='border border-gray-200 outline-none w-full h-20 px-3 py-[10px] resize-none'> {detail.notes} </span>
            </div>
        </div>

    )
})