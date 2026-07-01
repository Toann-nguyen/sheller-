import { IProduct } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from 'react-i18next';
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import { SelectProductsQuickV2 } from "../select-products-quick-v2";

interface IProps {
    onCloseModal: (value: boolean) => void;
    onSelect?: (item: IProduct[]) => void;
    warehouseId?: number;
}

export const ModalChoiceQuickProducts = observer(({ onCloseModal, onSelect, warehouseId }: IProps) => {
    const [t, i18n, ready] = useTranslation('common');
    const [selected, setSelected] = useState<IProduct[]>()
    const [isEmpty, setEmpty] = useState<boolean>(false)

    useEffect(() => {
        setEmpty(false)
    }, [])

    const addSelected = () => {
        if (selected?.length! > 0) {
            onSelect && onSelect(selected!)
            setSelected([])
            setEmpty(true)
        }
        onCloseModal(false)
    }

    return (
        <div className='flex flex-col justify-between'>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('quick_choice_product')}</span>
                    <button onClick={() => { onCloseModal(false) }}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='flex-none h-[377px] w-full'>
                <SelectProductsQuickV2 setSelected={setSelected} isEmpty={isEmpty} warehouseId={warehouseId} />
            </div>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase label={t('cancel') || ''} size='xs' onClick={() => onCloseModal(false)} />
                    <ButtonBase
                        template='ActionBlueOutline'
                        size='xs'
                        label={t('complete') || ''}
                        onClick={addSelected}
                    />
                </div>
            </div>
        </div>
    );
})