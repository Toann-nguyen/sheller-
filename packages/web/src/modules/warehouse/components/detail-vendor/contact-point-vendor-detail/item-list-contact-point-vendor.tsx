import { Dropdown } from "antd"
import { getColorFromId } from "core-common"
import { ContactPointVendorContextType } from "core-modules"
import { observer } from "mobx-react"
import { useContext, useState } from "react"
import { useTranslation } from "react-i18next"
import { ModalConfirmationDelete } from "src/based/components/custom/modal-confirmation-delete"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { ModalCreateContactPointVendorDetail } from "../../../containers/vendor-detail/contact-point-vendor-detail/create-contact-point-vendor-detail/modal-create-contact-point-vendor-detail"

export const ItemListContactPointVendor = observer(({ item, index, context }) => {
    const [t] = useTranslation('vendor', { keyPrefix: 'detail' });
    const { data, isCreate, setCreate } = useContext(context) as ContactPointVendorContextType;
    return (
        <>
            <div className='flex flex-row w-full h-10 items-center text-gray-700 cursor-pointer hover:shadow-lg px-3'>
                <span className='w-[53px] flex-none'>{1}</span>
                <div className='w-[15%] flex-none px-3 flex items-center gap-2'>
                    <div style={{ backgroundColor: getColorFromId(item.id!) }} className="flex-none h-[24px] w-[24px] rounded-full flex items-center justify-center text-white ">
                        <span className={` text-lmd `}>
                            {item?.name?.charAt(0)}
                        </span>
                    </div>
                    <span>{item?.name}</span>
                </div>
                <span className='w-[15%] flex-none px-3'>{item?.phone_number}</span>
                <span className='w-[15%] flex-none px-3'>{item?.email}</span>
                <span className='w-full px-3'>{`${item?.address}, ${item?.ward}, ${item?.district}, ${item?.province}`}</span>
                <span className='w-[15%] flex-none px-3'>{item?.position}</span>
                <MoreDropdown item={item} context={context} />
            </div>
            {isCreate && <ModalCreateContactPointVendorDetail open={isCreate} setOpen={setCreate} context={context} />}

        </>
    )
})


const MoreDropdown = observer(({ item, context }) => {
    const [t] = useTranslation("vendor", { keyPrefix: "detail" });
    const { setItemUpdate, setCreate, onDeleteContactPointVendor } = useContext(context) as ContactPointVendorContextType;
    const [openModal, setOpenModal] = useState<boolean>(false)

    const handleUpdate = async (e) => {
        e.stopPropagation();
        setItemUpdate(item)
        setCreate(true)
    }
    return <>
        <Dropdown
            trigger={['click']}
            dropdownRender={()=>
                <div
                    className="flex flex-col py-1.5 min-w-[120px] border-x border-b shadow-[0_4px_16px_0px_#00000026] text-gray-900 bg-white rounded cursor-pointer"
                >
                    <span
                        onClick={e => handleUpdate(e)}
                        className="py-2 px-3 mx-1 rounded-sm text-lmd text-gray-700 hover:bg-gray-100">{t('update')}</span>
                    <span
                        onClick={e => {
                            e.stopPropagation();
                            setOpenModal(true)
                        }}
                        className="py-2 px-3 mx-1 rounded-sm text-lmd text-gray-700 hover:bg-gray-100 mt-1">{t('delete')}</span>
                </div>
            }
        >
            <button className="w-[28px] h-[28px] flex-none flex items-center justify-center hover:bg-gray-50 rounded-full">
                <IconBase icon='more-2' size={16} color={Colors.gray[500]} />
            </button>
        </Dropdown >
        {
            openModal && <ModalConfirmationDelete
                setOpen={setOpenModal}
                openModal={openModal}
                modalLabel={t('notification')}
                modalTitle={t('note2')}
                modalContent={t('are_you_sure_you_want_to_delete_this_contact-point')}
                modalCancel={t('cancel')}
                modalSave={t('confirm')}
                onClickSave={() => onDeleteContactPointVendor(item?.id)}
            />
        }
    </>
})
