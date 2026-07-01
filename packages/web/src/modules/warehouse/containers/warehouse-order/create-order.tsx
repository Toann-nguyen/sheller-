import { INVENTORY_IMPORT_STATUS } from 'core-model';
import { OrderWarehouseListContext, OrderWarehouseListContextType, useCreateOrderWarehouseContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useCallback, useContext, useRef, useState } from 'react';
import Barcode from 'react-barcode';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, IconBase, Toast } from 'web-components';
import { CreateInforOrder } from '../../components/create-order/create-infor-order';
import { SeletedPurchaseOrder } from '../../components/create-order/selected-purchase-order';
import { CreateProductListContainer } from './create-order/create-product-list';
import { ModalPrintOrder } from './create-order/modal-print-order/modal-print-order';
interface IProps {
    context: any;
}

let validateCallback = async () => {
    return true;
}

export const CreateOrderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_order' });
    const { setCreate, onRefresh } = useContext(OrderWarehouseListContext) as OrderWarehouseListContextType;
    const [closeModal, onCloseModal] = useState<boolean>(false)
    const divRef = useRef<HTMLDivElement>(null)
    const { data, dataDetail, clearData, onSubmitData } = useCreateOrderWarehouseContext();
    const [openPrintOrder, setOpenPrintOrder] = useState<boolean>(false)
    const [clearErrorCallback, setClearErrorCallback] = useState<boolean>(false)

    const onPrintOrder = () => {
        setOpenPrintOrder(true);
    }

    const setValidateCallback = useCallback((value) => {
        validateCallback = value;
    }, []);

    const checkInfor = async () => {
        if (validateCallback) {
            if (await validateCallback()) {
                setClearErrorCallback(true)
                return true;
            }
        }
        setClearErrorCallback(false)
        return false;
    }

    const onClose = () => {
        setCreate(false)
        clearData()
    }

    const onSaveDraft = async () => {
        data.isCheckValidate = await Promise.resolve(false);
        data.isCheckValidate = await Promise.resolve(true);
        let isPause = await pauseContinue()
        if (isPause) {
            let check1 = await checkInfor();
            let check2 = data?.products?.length > 0
            let check3 = await checkProduct();
            if (check1 && check2 && check3) {
                try {
                    showLoading()
                    let res = await onSubmitData();
                    hideLoading();
                    if (!res.status) {
                        Toast(res.message || '', 'error');
                    } else {
                        Toast(res.message || '', 'success');
                        setCreate(false)
                        clearData()
                        onRefresh()
                    }
                } catch (e) {
                    hideLoading();
                }
            }
        }
    }

    const checkProduct = async () => {
        let isCheck = true;
        let isValidateAll = data.products.find(el => el.isValidated == false);
        if (isValidateAll) {
            isCheck = false;
        }
        return isCheck;
    }

    const pauseContinue = () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(true)
            }, 200);
        })
    }

    const onSave = async () => {
        data.isCheckValidate = await Promise.resolve(false);
        data.isCheckValidate = await Promise.resolve(true);
        let isPause = await pauseContinue()
        if (isPause) {
            let check1 = await checkInfor();
            let check2 = data?.products?.length > 0
            let check3 = await checkProduct();
            if (check1 && check2 && check3) {
                data!.status = INVENTORY_IMPORT_STATUS.STATUS_FINISHED;
                try {
                    showLoading();
                    let res = await onSubmitData();
                    hideLoading();
                    if (!res.status) {
                        Toast(res.message || '', 'error');
                    } else {
                        Toast(res.message || '', 'success');
                        setCreate(false)
                        clearData()
                        onRefresh()
                    }
                } catch (e) {
                    hideLoading();
                }
            }
        }
    }

    const onReject = () => {

    }

    return (
        <div ref={divRef} className='w-full border-b border-gray-100'>
            <ModalPrintOrder isOpen={openPrintOrder} onCloseModal={(value) => setOpenPrintOrder(value)} />
            <div className="w-full flex flex-none justify-between h-[48px] px-3 py-3 border-b-[1px] border-gray-100 items-center">
                <span className='text-llg text-black font-medium'>{t('header')}</span>
                <div className="flex flex-row items-center space-x-[20px]">
                    <button className="flex flex-row space-x-2 items-center"
                        onClick={onPrintOrder}
                    >
                        <IconBase icon='printer-outline' size={16} color={Colors.blue[600]} />
                        <span className='font-medium text-blue-600'>{t('print_check_sheet')}</span>
                    </button>
                    <ButtonBase
                        size='small'
                        template='ActionBase'
                        label={t('close') || ""}
                        iconLeft='close-outline'
                        onClick={() => {
                            onClose()
                        }}
                    />
                </div>
            </div>
            <div className='w-full flex flex-row pl-1 pr-3 pb-3 pt-1 items-center border-b-[1px] border-dashed border-gray-200'>
                <div className="w-1/3 flex flex-col items-start justify-start">
                    <div className="w-[165px] h-[78px] flex flex-col flex-none items-start justify-start">
                        {dataDetail &&
                            <>
                                <Barcode value={dataDetail?.code || ''} width={1} height={44} displayValue={false} marginLeft={0} />
                                <span className='font-normal text-lxs px-[9px]'>{t('code')}: {dataDetail?.code}</span>
                            </>
                        }
                    </div>
                </div>
                <div className="w-1/3 flex flex-col items-center justify-center">
                    <span className='text-xl text-gray-900 font-semibold uppercase'>{t('title')}</span>
                </div>
                <div className="w-1/3"></div>
            </div>
            <div className="w-full flex flex-col">
                <div className='w-full flex flex-row items-start'>
                    <div className="w-1/2">
                        <CreateInforOrder checkValidateCallBack={setValidateCallback} clearErrorCallBack={clearErrorCallback} />
                    </div>
                    <div className="w-1/2">
                        <SeletedPurchaseOrder />
                    </div>
                </div>
                <div className='flex min-h-[40px] p-3 flex-row space-x-2'>
                    <span className='text-lmd font-medium'>{t("upload_order_file")}</span>
                    <div className='flex flex-row items-center space-x-1 cursor-pointer'>
                        <IconBase icon='add-outline' size={10} color={Colors.blue[400]} />
                        <span className='text-blue-400 text-lxs underline'>{t("upload")}</span>
                    </div>
                </div>
            </div>

            <CreateProductListContainer />

            <div className="w-full h-[52px] py-[10px] px-3 flex flex-row items-center justify-end space-x-2">
                {(data?.status < INVENTORY_IMPORT_STATUS.STATUS_FINISHED) &&
                    <>
                        <ButtonBase
                            label={t('submit_cancel') || ''}
                            onClick={() => {
                                onReject()
                            }}
                            size='xs'
                        />
                        <ButtonBase
                            label={t('button_save_draft') || ''}
                            onClick={onSaveDraft}
                            size='xs'
                            template='ActionBlueOutline'
                            iconLeft='save'
                        />
                        <ButtonBase
                            label={t('button_save_more') || ''}
                            onClick={onSave}
                            size='xs'
                            template='ActionBlue'
                            iconLeft='save'
                        />
                    </>
                }
                {(data?.status === INVENTORY_IMPORT_STATUS.STATUS_FINISHED) &&
                    <ButtonBase
                        label={t('close') || ''}
                        onClick={() => {
                            setCreate(false)
                            clearData()
                        }}
                        size='xs'
                        template='ActionBaseBorder'
                    />
                }
            </div>
        </div>
    );
});

