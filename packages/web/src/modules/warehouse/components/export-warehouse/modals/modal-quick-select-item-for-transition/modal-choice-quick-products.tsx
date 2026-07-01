import { REFERENCE_SUBTAB } from "core-model";
import { useCreateExportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from 'react-i18next';
import { Colors } from "web-assets";
import { IconBase, RadioGroup } from "web-components";
import { SelectPackageQuick } from "./select-package-quick";
import { SelectProductsQuick } from "./select-products-quick";

interface IProps {
    onCloseModal: (value: boolean) => void;
    onSelect?: (item: any[]) => void;
}

export const ModalChoiceQuickProductsForTransition = observer(({ onCloseModal, onSelect }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: "create_warehouse" });
    const { data } = useCreateExportWarehousesContext()
    const [filter, setFilter] = useState<REFERENCE_SUBTAB>(data.reference_subtab || REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT)

    const dataOption = [
        {
            value: REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT,
            label: t("product")
        },
        {
            value: REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE,
            label: t("package")
        }
    ]

    return (
        <div className='flex flex-col justify-between'>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('quick_select')}</span>
                    <RadioGroup
                        disabled={data.data_transfer && data.data_transfer?.length > 0 ? true : false}
                        value={filter}
                        data={dataOption} primary size="xs"
                        onChange={(value) => {
                            setFilter(value)
                        }}
                    />
                    <button onClick={() => { onCloseModal(false) }}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='flex-none w-full'>
                {filter === REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT &&
                    <SelectProductsQuick onSelect={onSelect} onCloseModal={onCloseModal} warehouseId={data.warehouse.id} />
                }
                {filter === REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE &&
                    <SelectPackageQuick onSelect={onSelect} onCloseModal={onCloseModal} />
                }
            </div>
        </div>
    );
})