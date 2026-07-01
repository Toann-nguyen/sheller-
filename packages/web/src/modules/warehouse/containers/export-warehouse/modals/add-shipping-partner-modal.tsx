import { Modal } from 'antd';
import { useCreateExportWarehousesContext } from 'core-modules';
import { CreateExportWarehouseModel } from 'core-server';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, ButtonIcon, IconBase, InputEditing, RadioGroup } from 'web-components';
import "./add-shipping-partner-modal.css";

interface IProps {
    isOpen?: boolean;
    detail?: CreateExportWarehouseModel;
}

export const AddShippingPartnerModal = observer(({ isOpen }: IProps) => {
    const { data } = useCreateExportWarehousesContext()
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const handleClose = () => {
    
    }

    const inputTranlateName = {
        enterName: t("enter_name"),
        enterFullname: t("enter_fullname"),
        enter: t("enter"),
        enterContact_phone: t("enter_contact_phone"),
        enterContact_email: t("enter_contact_email"),
        enterAddress: t("enter_address"),
    }

    return (
        <Modal className='ready-package-modal' footer={null} open={false} width={900} maskClosable={false} closable={false}>
            {/* wrapper */}
            <div className='w-full'>
                <div className='w-full border-b-[1px] flex flex-row justify-between items-center py-1 pl-4'>
                    <span className='text-llg font-medium'>{t("add_shipping_partner")}</span>
                    <ButtonIcon icon='close-outline' onClick={handleClose} />
                </div>

                <div className='w-full flex flex-row py-4 px-2 space-x-4'>
                    <div className='flex-[3] flex flex-col items-start justify-start'>
                        {/* fill shipping partner */}
                        <div className="w-full flex flex-row space-x-2 mb-[6px]">
                            <span className='w-[180px] font-medium text-llg text-right text-black'>{t('unit_name')}:</span>
                            <div className='w-[calc(100%-180px)]'><InputEditing className='text-llg font-medium' placeholder={inputTranlateName.enterName} /></div>
                        </div>
                        <div className="w-full flex flex-row space-x-2 mb-[6px]">
                            <span className='w-[180px] font-normal text-right text-md text-black'>{t('fullname')}:</span>
                            <div className='w-[calc(100%-180px)]'><InputEditing className='font-normal text-md' placeholder={inputTranlateName.enterFullname} /></div>
                        </div>
                        <div className="w-full flex flex-row space-x-2 mb-[6px]">
                            <span className='w-[180px] font-normal text-right text-md text-black'>MST:</span>
                            <div className='w-[calc(100%-180px)]'><InputEditing className='font-normal text-md' placeholder={inputTranlateName.enter + "MST"} /></div>
                        </div>
                        <div className="w-full flex flex-row space-x-2 mb-[6px]">
                            <span className='w-[180px] font-normal text-right text-md text-black'>{t('vendor_from')}/{t("deliver")}:</span>
                            <div className='w-[calc(100%-180px)]'><InputEditing className='font-normal text-md' placeholder={inputTranlateName.enterName} /></div>
                        </div>
                        <div className="w-full flex flex-row space-x-2 mb-[6px]">
                            <span className='w-[180px] font-normal text-right text-md text-black'>{t('phone_number')}:</span>
                            <div className='w-[calc(100%-180px)]'><InputEditing className='font-normal text-md' placeholder={inputTranlateName.enterContact_phone} /></div>
                        </div>
                        <div className="w-full flex flex-row space-x-2 mb-[6px]">
                            <span className='w-[180px] font-normal text-right text-md text-black'>Email:</span>
                            <div className='w-[calc(100%-180px)]'><InputEditing className='font-normal text-md' placeholder={inputTranlateName.enterContact_email} /></div>
                        </div>
                        <div className="w-full flex flex-row space-x-2 mb-[6px]">
                            <span className='w-[180px] font-normal text-right text-md text-black'>{t('address')}:</span>
                            <div className='w-[calc(100%-180px)]'><InputEditing className='font-normal text-md' placeholder={inputTranlateName.enterAddress} /></div>
                        </div>

                        <div className="flex flex-row space-x-2 mb-[6px]">
                            <span className='w-[180px] font-normal text-right text-md text-black'>{t('status')}:</span>
                            <RadioGroup className='text-left' data={[
                                { value: "intergrated", label: t("intergrated") },
                                { value: "nonintergrated", label: t("nonintergrated") },
                            ]} />

                        </div>

                    </div>

                    {/* upload logo brand */}
                    <div className='flex-[2] flex justify-center items-center'>
                        <div className='bg-gray-50 w-full h-[160px] flex flex-col space-y-1 justify-center items-center'>
                            <IconBase icon='upload-outline' size={"16px"} />
                            <span className='text-md font-normal text-center'>{t("drag_and_drop_to_upload")}: (16:9)</span>
                            <button className='underline text-md font-normal text-blue-400 '>{t("select_image")}</button>
                        </div>
                    </div>
                </div>



                <div className='flex flex-row justify-end border-t-[1px] p-2'>
                    <ButtonBase
                        label={t('button_cancel') || ''}
                        size='xs'
                        onClick={handleClose}
                    />
                    <ButtonBase
                        label={t('button_confirm') || ''}
                        size='xs'

                        template='ActionBlueOutline'
                        iconLeft='add-outline'
                    />
                </div>
            </div>
        </Modal >
    );
});

