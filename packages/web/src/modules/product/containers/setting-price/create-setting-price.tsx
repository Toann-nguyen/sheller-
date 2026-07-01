import { ProductPriceSettingContextType, useCreateProductSettingPriceContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, Toast } from 'web-components';
import { SelectProductContainer } from 'web-container';
import { ClassifySettingPrice } from '../../components/setting-price/classify-setting-price';
import { GroupSettingPrice } from '../../components/setting-price/group-setting-price';
import { InfoProductSettingPrice } from '../../components/setting-price/info-product-setting-price';
import { SettingUnits } from '../../components/setting-price/setting-units';
interface IProps {
    context: any;
}

export const CreateSettingPriceContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_setting_price' });
    const { isCreate, setCreate, onRefresh, itemUpdate, setItemUpdate } = useContext(props.context) as ProductPriceSettingContextType;
    const { data, clearData, initDataUpdate, onValidateItem, onCreateSettingPrice } = useCreateProductSettingPriceContext();

    useMemo(async () => {
        if (!itemUpdate) return;
        await initDataUpdate(itemUpdate);
    }, [itemUpdate])

    const onSubmit = async () => {
        if (!onValidateItem()) return;

        let res = await onCreateSettingPrice();

        if (res.status) {
            Toast(t('create_success'), 'success');
            setCreate(false);
            clearData();
            onRefresh();
        } else {
            Toast(res.message, 'error');
        }
    }

    return (
        <div className='flex flex-col border-b border-gray-100'>
            <div className="w-full flex flex-none justify-between px-3 py-[14px] border-b border-gray-100">
                <span className='text-llg text-black font-medium'>{t('header')}</span>
            </div>

            {!itemUpdate &&
                <div className='w-[400px] px-3 pt-[14px] pb-7'>
                    <SelectProductContainer label={t('add_product') || ''} onSelect={(item) => setItemUpdate(item)} />
                </div>
            }

            {itemUpdate &&
                <InfoProductSettingPrice />
            }

            <SettingUnits />

            {!itemUpdate &&
                <div className='w-full flex flex-col'>
                    <div className="flex flex-col border-b border-gray-100 p-3">
                        <span className='text-llg font-medium text-gray-900'>{t('product_classify')}</span>
                        <div className='w-full flex justify-center items-center'>
                            <span className='text-lmd text-gray-500'>{t('please_choose_product')}</span>
                        </div>
                    </div>
                    <div className="flex flex-col p-3">
                        <span className='text-llg font-medium text-gray-900'>{t('product_classify_list')}</span>
                        <div className='w-full flex justify-center items-center'>
                            <span className='text-lmd text-gray-500'>{t('please_choose_product')}</span>
                        </div>
                    </div>
                </div>
            }

            {itemUpdate &&
                <div className='w-full'>
                    <ClassifySettingPrice />
                    <GroupSettingPrice />
                </div>
            }

            <div className="w-full h-[52px] py-[10px] px-3 mt-6 flex flex-row items-center justify-end space-x-2 border-t-[1px] border-gray-100">
                <ButtonBase
                    label={t('cancel') || ''}
                    onClick={() => {
                        setCreate(false)
                        setItemUpdate(undefined)
                        clearData()
                    }}
                    size='xs'
                />
                <ButtonBase
                    label={t('save') || ''}
                    onClick={onSubmit}
                    size='xs'
                    template='ActionBlueOutline'
                    iconLeft='save'
                />
            </div>
        </div>
    );
});
