import { Modal } from "antd";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StepTrackbarCreateProductInVendor } from "src/modules/warehouse/containers/vendor-detail/step-trackbar-create-product-in-vendor";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import './modal-create-product-in-vendor.css';
import { AddNewProductVendorContentStep1 } from "./step1/add-new-product-vendor-content-step1";
import { AddNewProductVendorContentStep2 } from "./step2/add-new-product-vendor-content-step2";
import { AddNewProductVendorContentStep3 } from "./step3/add-new-product-vendor-content-step3";

interface IProps {
    setOpen: (value: boolean) => void;
    open: boolean;

}

export const ModalCreateProductInVendor = observer(({ open, setOpen }: IProps) => {

    return (
        <Modal
            closable={false}
            open={open !== undefined}
            style={{ height: '100vh' }}
            zIndex={9999}
            footer={null}
            onCancel={() => {
                setOpen(false);
            }}
            className="custome-modal-add-product"
        >
            <ContentModal
                onCloseModal={setOpen}

            />
        </Modal>
    )
});

const data = {
    name: 'Công ty TNHH ABC',
    address: 'Số 1, Đường ABC, Quận 1, TP Hồ Chí Minh',
    phone: '0123456789',
    step: 1
}

const ContentModal = ({ onCloseModal }) => {
    const [t, i18n, ready] = useTranslation("vendor", { keyPrefix: "detail" });
    const [step, setStep] = useState(1);
    return (
        <div className='flex flex-col w-full h-ful'>
            <div className='flex flex-row justify-between items-center h-[52px] w-full border-b px-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{t("add_new_product")}</span>
                <div className="flex items-center">
                    <StepTrackbarCreateProductInVendor data={data} step={step}/>
                    <div onClick={() => onCloseModal(false)}>
                        <IconBase icon='close-outline' className="cursor-pointer" size='18' color={Colors.black} />
                    </div>
                </div>
            </div>
            <div className=' flex flex-col items-center gap-3 overflow-auto'>
                {step === 1 &&
                    <AddNewProductVendorContentStep1 />
                }
                {step === 2 &&
                    <AddNewProductVendorContentStep2 />
                }
                {step === 3 &&
                    <AddNewProductVendorContentStep3 />
                }

            </div>
            <div className='flex flex-row justify-end gap-[10px] items-center h-[56px] space-x-2 px-3  border-t-[1px] border-gray-100'>
                {step !== 3 &&
                    <button className='text-red-400 border border-red-400 text-lmd font-medium cursor-pointer py-2 px-3  h-8 flex items-center justify-center gap-2'
                        onClick={() => {
                            onCloseModal(false)
                            setStep(1)
                        }}
                    >
                        {t('cancel')}
                    </button>
                }

                {step !== 3 &&
                    <button className='text-white bg-blue-500 text-lmd font-medium cursor-pointer py-2 px-3  h-8 flex items-center justify-center gap-1'

                        onClick={() => {
                            console.log('save')
                            setStep(step + 1)
                        }}
                    >
                        <IconBase icon='arrowright' className="cursor-pointer" size='16' color={Colors.white} />
                        {t('continue')}
                    </button>
                }
                {step === 3 && <button className='text-white bg-blue-500 text-lmd font-medium cursor-pointer py-2 px-3  h-8 flex items-center justify-center gap-1'

                    onClick={() => {
                        console.log('save')
                        // onComplete();
                    }}
                >
                    <IconBase icon='complete' className="cursor-pointer" size='16' color={Colors.white} />
                    {t('complete')}
                </button>
                }
            </div>
        </div>
    )
}

