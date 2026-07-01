import { ProductPriceSettingContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase } from 'web-components';
import { ModalPrintExportPrice } from './setting-price/modal-print-export-price/modal-print-export-price';
interface IProps {
    context: any;
}

export const ProductSettingPriceHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'setting_price' });
    const { filter, setCreate, isCreate, onRefresh, isImport, setImport } = useContext(props.context) as ProductPriceSettingContextType;
    const [openPrintExportPrice, setOpenPrintExportPrice] = useState<boolean>(false)

    return (
        <div className='w-full flex justify-between items-center px-3 py-2 border-b flex-none border-gray-100'>
            <span className='text-llg text-black font-medium'>{t('header')}</span>
            <div className="flex flex-row space-x-2 items-start">
                <div className='flex flex-row items-center space-x-2'>
                    <ButtonBase
                        iconLeft='download-outline'
                        label={t('export_price') || ''}
                        size='xs'
                        onClick={() => setOpenPrintExportPrice(true)}
                        template="ActionBlueOutline"
                    />
                </div>
            </div>

            <ModalPrintExportPrice isOpen={openPrintExportPrice} onCloseModal={(value) => setOpenPrintExportPrice(value)} />
        </div>
    );
});
