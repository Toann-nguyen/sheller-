import { useProductDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { dataProductCharacteristic } from "web-common";
import { ButtonBase, IconBase } from "web-components";
import { ModalUpdateCharacteristicProductDetail } from "./modal-update-characteristic-company-detail/modal-update-characteristic-product-detail";

interface ICharacteristic {
    id: number;
    label: string;
    icon: string;
}

export const ListSpecializationProductDetail = observer(() => {
    const { t } = useTranslation('product', { keyPrefix: 'detail' });
    const [open, setOpen] = useState(false);
    const [dataCharacteristic, setDataCharacteristic] = useState([] as ICharacteristic[]);
    const { dataDetail, getDataDetail, stateEditProductDetail } = useProductDetailContext();
    let listCharacteristicActive = dataProductCharacteristic;

    const setOpenModal = (value: boolean) => {
        getDataDetail()
        setOpen(value);
    }

    useEffect(() => {
        const filteredObjects = listCharacteristicActive.filter(obj => dataDetail?.characteristics?.includes(obj.id));
        setDataCharacteristic(filteredObjects);
    }, [])

    return (
        <div className="mx-3 border border-gray-100 rounded-[1px]">
            <div className="flex items-center justify-between">
                <div className="text-llg font-medium gap-3 text-gray-900 p-3">{t('specialization_product')}</div>
                {(stateEditProductDetail.value === 'default') && <ButtonBase
                    label={t('select_characteristics')!}
                    className="text-blue-400 text-lmd"
                    size="small"
                    template="ActionBgNone"
                    onClick={() => setOpen(true)}
                />}
                {
                    open && <ModalUpdateCharacteristicProductDetail setOpen={setOpenModal} open={open} />
                }
            </div>
            {
                listCharacteristicActive.filter(obj => dataDetail?.characteristics?.includes(obj.id)).length === 0
                &&
                <EmptyDataSpecializationProductDetail />
            }
            {
                listCharacteristicActive.filter(obj => dataDetail?.characteristics?.includes(obj.id)).length > 0 &&
                <div className="flex flex-wrap px-3 pb-3 pt-1">
                    {listCharacteristicActive.filter(obj => dataDetail?.characteristics?.includes(obj.id))?.map((item, index) => {
                        return (<ItemSpecializationProductDetail item={item} />)
                    })}
                </div>
            }
        </div>
    )
})
const EmptyDataSpecializationProductDetail = observer(() => {
    const { t } = useTranslation('product', { keyPrefix: 'detail' });
    return (
        <div className="flex items-center justify-center text-gray-500 h-[116px]">
            {t('no_information')}
        </div>
    )
})

const ItemSpecializationProductDetail = observer(({ item }) => {
    const { t } = useTranslation('product', { keyPrefix: 'detail' });

    return (
        <div key={item?.id} className="flex items-center gap-2 w-[25%] mb-2">
            <IconBase icon={item?.icon} size={16} color={Colors.gray[700]} />
            <span className="text-gray-700 text-lmd">{t(item?.label)}</span>
        </div>
    )
})