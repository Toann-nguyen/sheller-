import { ProductListingsContextType, useCreateProductContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useCallback, useContext, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, Toast } from 'web-components';
import { BasicInforProduct } from '../../components/create-product/basic-infor-product';
import { ClassifyProductContainer } from '../../components/create-product/classify-product';
import { DetailInforProduct } from '../../components/create-product/detail-infor-product';
import { ShippingInforProduct } from '../../components/create-product/shipping-infor-product';
import { TaxesProduct } from '../../components/create-product/taxes-product';
interface IProps {
    context: any;
}

let validateBasicInforCallback = async () => {
    return true;
}

let validateShippingCallback = async () => {
    return true;
}

export const CreateProductContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_product' });
    const { isCreate, setCreate, onRefresh, itemUpdate, setItemUpdate } = useContext(props.context) as ProductListingsContextType;
    const { data, onUpdateProduct, clearData, onCreateProduct, onValidateProductItem, initDataUpdate } = useCreateProductContext();
    const [clearErrorBasicInfor, setClearErrorBasicInfor] = useState<boolean>(false)
    const [clearErrorShipping, setClearErrorShipping] = useState<boolean>(false)

    useMemo(async () => {
        if (!itemUpdate) return;
        await initDataUpdate(itemUpdate);
    }, [itemUpdate])

    const setValidateBasicInforCallback = useCallback((value) => {
        validateBasicInforCallback = value;
    }, []);

    const setValidateShippingCallback = useCallback((value) => {
        validateShippingCallback = value;
    }, []);

    const checkBasicInfor = async () => {
        if (validateBasicInforCallback) {
            if (await validateBasicInforCallback()) {
                setClearErrorBasicInfor(true)
                return true;
            }
        }
        setClearErrorBasicInfor(false)
        return false;
    }

    const checkShipping = async () => {
        if (validateShippingCallback) {
            if (await validateShippingCallback()) {
                setClearErrorShipping(true)
                return true;
            }
        }
        setClearErrorShipping(false)
        return false;
    }

    const onSubmit = async () => {
        let validateBasicInfor = await checkBasicInfor();
        let validateShipping = await checkShipping();
        let validateMultiItem = await onValidateProductItem();

        console.log('validateBasicInfor', validateBasicInfor, validateShipping, validateMultiItem)

        if (validateBasicInfor && validateShipping && validateMultiItem) {
            let res;
            showLoading()
            if (data.detailProductUpdate) {
                res = await onUpdateProduct();
            } else {
                res = await onCreateProduct();
                console.log('res', res)
            }
            hideLoading();
            if (res.status) {
                if (data.detailProductUpdate)
                    Toast(t("update_success"), 'success');
                else {
                    Toast(t("create_success"), 'success');
                }
                setCreate(false);
                clearData();
                setClearErrorShipping(false)
                setClearErrorBasicInfor(false)
                onRefresh();
            } else {
                Toast(res.message, 'error');
            }
        }
    }

    return (
        <div className='flex flex-col border-b border-gray-100'>
            <div className="w-full flex flex-none justify-between px-3 items-center h-[40px]">
                <span className='text-llg text-black font-medium'>{t('header')}</span>
                {/* <div className="flex flex-row space-x-2 items-start">
                    <div className='flex flex-col'>
                        <ButtonBase
                            iconLeft='change-outline'
                            label={t('sync_course') || ''}
                            size='xs'
                            onClick={() => { }}
                            template="ActionBaseBorder"
                        />
                        <span className='text-lsm text-gray-500'>{t('latest_sync')}: 10:56 05/04/2023</span>
                    </div>
                    <ButtonBase
                        iconLeft='upgrade-product-outline'
                        label={t('update_product') || ''}
                        size='xs'
                        onClick={() => { }}
                        template="ActionBaseBorder"
                    />
                </div> */}
            </div>

            <div className="w-full flex flex-none justify-between px-3 py-[6px] bg-gray-50">
                <span className='text-lg uppercase text-gray-900'>{t('basic_infor')}</span>
            </div>

            <BasicInforProduct checkValidateCallBack={setValidateBasicInforCallback} clearErrorCallBack={clearErrorBasicInfor} />

            <div className="w-full flex flex-none justify-between px-3 py-[6px] bg-gray-50">
                <span className='text-lg uppercase text-gray-900'>{t('detail_infor')}</span>
            </div>

            <DetailInforProduct />

            <div className="w-full flex flex-none justify-between px-3 py-[6px] bg-gray-50">
                <span className='text-lg uppercase text-gray-900'>{t('product_classify')}</span>
            </div>

            <ClassifyProductContainer />

            <div className="w-full flex flex-none justify-between px-3 py-[6px] bg-gray-50">
                <span className='text-lg uppercase text-gray-900'>{t('taxes')}</span>
            </div>
            <TaxesProduct />

            <div className="w-full flex flex-none justify-between px-3 py-[6px] bg-gray-50">
                <span className='text-lg uppercase text-gray-900'>{t('shipping_infor')}</span>
            </div>

            <ShippingInforProduct
                checkValidateCallBack={setValidateShippingCallback} clearErrorCallBack={clearErrorShipping}
            />

            <div className="w-full h-[52px] py-[10px] px-3 flex flex-row items-center justify-end space-x-2 border-t-[1px] border-gray-100">
                <ButtonBase
                    label={t('button_cancel') || ''}
                    onClick={() => {
                        setCreate(false)
                        setItemUpdate(undefined);
                        clearData()
                    }}
                    size='xs'
                />
                <ButtonBase
                    label={t('button_save') || ''}
                    onClick={onSubmit}
                    size='xs'
                    template='ActionBlueOutline'
                    iconLeft='save'
                />
            </div>
        </div>
    );
});
