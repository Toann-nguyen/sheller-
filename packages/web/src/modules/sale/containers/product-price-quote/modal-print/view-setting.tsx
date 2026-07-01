import { useWarehosuePrintBillContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CheckBox } from "web-components";
import { DataPrintSetting } from "web-container";

interface Iprop {
    refObject?: React.RefObject<any>
    onCloseModal?: (value: boolean) => void
    dataPrintSeting: DataPrintSetting[]
}

export const ViewSetting = observer(({ refObject, onCloseModal, dataPrintSeting }: Iprop) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const { dataPrint } = useWarehosuePrintBillContext();

    const handleCloseModal = () => {
        onCloseModal && onCloseModal(false)
    }

    return (
        <div className='w-full h-full sticky top-0 flex flex-col border-l '>
            <div className='bg-gray-50 h-11 px-3 items-center flex'>
                <span>{t("setting_view")}</span>
            </div>
            <div className='h-full flex flex-col justify-between'>
                <div className="px-3 pt-3 space-y-2">
                    {dataPrintSeting?.map((itemChcek, index) => (
                        <div key={index}>
                            <span className="font-medium">{t(itemChcek.title)}</span>
                            {itemChcek.list.map((item, index) => (
                                <CheckBox primary label={t(item.title)! || ""}
                                    key={index}
                                    size="xs"
                                    onChange={() => dataPrint[item.key] = !dataPrint[item.key]}
                                    checked={dataPrint[item.key]}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
})