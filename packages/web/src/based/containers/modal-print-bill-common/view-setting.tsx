import { useWarehosuePrintBillContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import ReactToPrint from "react-to-print";
import { ButtonBase, CheckBox } from "web-components";
import { DataPrintSetting } from "./base-print-bill";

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
        <div className='w-[305px] h-full sticky top-0 flex flex-col border-l '>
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
                <div className='flex flex-row justify-end p-3 border-t space-x-2'>

                    <ButtonBase label={t("cancel")!} template='ActionBase' size='small' onClick={(() => handleCloseModal())} />
                    <ReactToPrint
                        pageStyle={
                            `@media print {
                            @page { size: A4; }
                        }`}
                        trigger={() =>
                            <ButtonBase label={t("print")!} template='ActionBlue' size='small'
                                iconLeft="printer-outline"
                            />}
                        content={() => refObject && refObject.current}
                    />
                </div>
            </div>
        </div>
    )
})