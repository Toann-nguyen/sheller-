import { Modal } from "antd"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { dataProductCharacteristic } from "web-common"
import { ButtonBase, IconBase } from "web-components"
import './modal-show-all-supplier-company-detail.css'

interface Iprops {
    open: boolean;
    setOpen: (value: boolean) => void;
    data?: any;
}

export const ModalShowAllSupplierProductDetail = observer(({ open, setOpen, data }: Iprops) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'detail' });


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
            className="custome-modal-show-supplier"
        >
            <ContentModal setOpen={setOpen} data={data} />
        </Modal>
        //
    )
})

interface Iprops2 {
    open?: boolean;
    setOpen: (value: boolean) => void;
    data?: any;
}


const ContentModal = ({ setOpen, data }: Iprops2) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'detail' });
    let listCharacteristicActive = dataProductCharacteristic.slice(0, 10)

    return (
        <div className='flex flex-col w-full h-full justify-between'>
            <div className='flex flex-none flex-row justify-between items-center h-[52px] w-full border-b px-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('all_suppliers')}</span>
                <div onClick={() => setOpen(false)}>
                    <IconBase icon='close-outline' className="cursor-pointer" size='18' color={Colors.black} />
                </div>
            </div>
            <div className="h-full">
                {
                    data?.map(item =>
                        <div key={item.id} className="flex flex-col gap-1 p-4 border-b border-gray-100">
                            <span className=" text-gray-900 text-llg font-medium">{item.name}</span>
                            <div className="flex items-center gap-1">
                                <IconBase icon='location-outline' size='16' color={Colors.gray[700]} />
                                <span className="text-md text-gray-900">{item.address}</span>
                            </div>
                        </div>)
                }
            </div>
            <div className={`flex flex-none flex-row justify-end  gap-[10px] items-center h-[56px] space-x-2 px-3  border-t-[1px] border-gray-100 `}>
                <ButtonBase 
                    iconLeft="close-outline"
                    template="ActionBlue"
                    size="small"
                    onClick={() => setOpen(false)}
                    label={t('close')!}
                />
            </div>
        </div>
    )
}