import { useCreatePrintListBillPackageModalContext } from "core-modules";
import { PackingPackageModel } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, ButtonBase, RadioGroup } from "web-components";
import { CreateFullPrintListBillPackage } from "./create-full-print-bill-package";
import { CreateSimplePrintListBillPackage } from "./create-simple-print-bill-package";
interface IProps {
    packages?: PackingPackageModel[];
    onClose: () => void;
    onPrint?: () => void;
    handlePrint: () => void
}
export const CreatePrintListBillPackage = observer(({ packages, onClose, handlePrint }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'print_list_bill_package_modal' });
    const { dataCreate, onClear } = useCreatePrintListBillPackageModalContext();

    return (
        <div className='w-1/3 text-black'>
            <div className="bg-gray-50 px-2 py-2 font-medium text-llg ">{t("display_settings")}</div>
            <div className="h-[510px] overflow-y-auto text-lmd ">
                <RadioGroup primary className="py-2" data={[
                    {
                        value: 0,
                        label: t("simple")
                    },
                    {
                        value: 1,
                        label: t("full")
                    }
                ]} value={dataCreate.display_description} onChange={(value) => dataCreate.display_description = value} />
                <div className="font-medium px-2">{t("Content")}</div>
                {dataCreate.display_description === 0 && <CreateSimplePrintListBillPackage packages={packages} />}
                {dataCreate.display_description === 1 && <CreateFullPrintListBillPackage packages={packages} />}
            </div>

            <div className="flex justify-end py-3 px-3 space-x-2">
                <ButtonBase size={"xs"} label={t("cancel")!} template="ActionBase" onClick={() => {
                    onClear()
                    onClose()
                }} />
                {/* <ReactToPrint
                    trigger={() => */}
                <ButtonAdd
                    menus={[
                        {
                            key: 'print_bill_packing',
                            label: t("upload_file_PDF"),

                        }
                    ]}
                    iconLeft={"printer-outline"}
                    label={t("spint_stamp")!}
                    template='ActionBlue'
                    onClick={() => {
                        handlePrint();
                    }}
                />
                {/* }
                    content={() => refObject && refObject.current}
                /> */}
            </div>
        </div>
    )
})