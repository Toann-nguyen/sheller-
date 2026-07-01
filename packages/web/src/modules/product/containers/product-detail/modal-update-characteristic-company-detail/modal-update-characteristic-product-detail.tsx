import { Modal } from "antd"
import { useProductDetailContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { dataProductCharacteristic, hideLoading, showLoading } from "web-common"
import { ButtonBase, CheckBox, IconBase, Toast } from "web-components"
import './modal-update-characteristic-product-detail.css'

export const ModalUpdateCharacteristicProductDetail = observer(({ open, setOpen }) => {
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
            className="custome-modal-update-characteristic"
        >
            <ContentModal
                setOpen={setOpen}
            />
        </Modal>
        //
    )
})

const ContentModal = observer(({ setOpen }) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'detail' });
    let listCharacteristicActive = dataProductCharacteristic

    const { dataDetail, onUpdateProduct, onValidateProductItem, getDataDetail } = useProductDetailContext()

    const onComplete = async () => {
        showLoading()
        const validate = await onValidateProductItem()
        if (validate) {
            const res = await onUpdateProduct()
            if (res.status) {
                setOpen(false)
                Toast(res.message, 'success')
            } else {
                Toast(res.message, 'error')
            }
        } else {
            Toast(t('please_fill_in_the_required_fields'), 'error')
        }
        hideLoading()

    }
    return (
        <div className='flex flex-col w-full h-ful'>
            <div className='flex flex-row justify-between items-center h-[52px] w-full border-b px-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('select_product_characteristics')}</span>
                <div onClick={() => setOpen(false)}>
                    <IconBase icon='close-outline' className="cursor-pointer" size='18' color={Colors.black} />
                </div>
            </div>
            <div className='p-2.5 grid grid-cols-3 items-center gap-3 flex-wrap'>
                {
                    listCharacteristicActive.map(x =>
                        <div className="w-full flex flex-row items-center space-x-1">
                            <CheckBox primary
                                size="xs"
                                checked={dataDetail?.characteristics?.includes(x.id)}
                                onChange={() => {
                                    dataDetail?.characteristics && (dataDetail.characteristics = dataDetail?.characteristics?.includes(x.id) ? dataDetail?.characteristics?.filter(y => y !== x.id) : [...dataDetail?.characteristics, x.id])
                                }}
                            />
                            <IconBase icon={x.icon} size={12} color={Colors.black} />
                            <span className="text-md text-gray-900">{t(x.label)}</span>
                        </div>)
                }
            </div>
            <div className={`flex flex-row  gap-[10px] items-center h-[56px] space-x-2 px-3  border-t-[1px] border-gray-100 justify-end`}>

                <ButtonBase
                    label={t('close')!}
                    size="xs"
                    template="ActionBase"
                    onClick={() => {
                        setOpen(false)
                    }}
                />
                <ButtonBase
                    type="submit"
                    label={t('save')!}
                    size="xs"
                    iconLeft="complete"
                    template="ActionBlue"
                    onClick={() => {
                        onComplete()
                    }}
                />
            </div>
        </div>
    )
})
