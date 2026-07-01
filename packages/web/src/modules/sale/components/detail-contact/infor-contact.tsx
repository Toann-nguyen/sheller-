import { Dropdown } from "antd";
import { GENDER_TYPE, TYPE_CONTACT_SELECT } from "core-model";
import { useContactDetailContext } from "core-modules";
import moment from 'moment';
import { startTransition, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { DetailContactModal } from "../../containers/modal-detail-contact/modal-detail-contact";
import { InforEmailContactCustomer } from "./infor-email-contact-customer";
import { InforPhoneContactCustomer } from "./infor-phone-contact-customer";
import { ModalUpdateSourceContact } from "./modal-update-source-contact/modal-update-source-contact";
interface IProps {
    context: any;
}
export const InforContact = ({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const { detail, activeIndex, onUpdateContact } = useContactDetailContext();
    const [statusInfor, setShowInfor] = useState(false);
    const divRef = useRef<HTMLDivElement>(null)
    const modalRef = useRef<any>(null);
    const [typeUpdateContact, setTypeUpdateContact] = useState<TYPE_CONTACT_SELECT>();
    useEffect(() => {
        if (activeIndex === "1") {
            startTransition(() => {
                setTimeout(() => {
                    divRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
                }, 200)
            })
        }
    }, [activeIndex])

    const handleUpdateContact = (key) => {
        setTypeUpdateContact(key);
    };

    useEffect(() => {
        if (typeUpdateContact) { // Kiểm tra nếu typeUpdateContact đã được cập nhật
            modalRef.current.open(); // Gọi hàm mở modal
        }
    }, [typeUpdateContact]); // Theo dõi sự thay đổi của typeUpdateContact


    return (
        <div className="w-full"
            ref={divRef}
        >
            <div className="w-full h-[40px] border-b border-gray-200 flex flex-none items-center px-3 ">
                <div className="w-1/2 flex-none items-center flex flex-row space-x-2">
                    <IconBase icon="profile-outline" size={20} color={Colors.blue[600]} />
                    <span className="text-llg font-medium text-blue-600">{t('basic_infor')}</span>
                    <MoreDropdownUpdate
                        context={context}
                        openModalUpdate={(key) => {
                            handleUpdateContact(key)
                        }}
                    />
                </div>
                <div className="w-1/2 text-right">
                    <button className="text-blue-400"
                        onClick={() => {
                            modalRef.current.open()
                        }}>
                        {statusInfor ? t('short_infor') : t('full_infor')}
                    </button>
                </div>
            </div>

            <div className="w-full flex flex-row px-1 py-2 text-gray-700">
                <div className="w-full">
                    <InforPhoneContactCustomer context={context} />
                    <InforEmailContactCustomer context={context} />

                    <div className='flex flex-row items-center space-x-2 px-2 py-1.5 hover:bg-gray-50 rounded-sm'>
                        <div className="flex items-center gap-1">
                            <IconBase icon='location-outline' size={16} />
                            <span className='text-lmd'>{t('address')}:</span>
                        </div>
                        {detail?.default_address ?
                            <span className='font-normal text-black'>{detail?.default_address.address}, {detail?.default_address.ward}, {detail?.default_address.district}, {detail?.default_address.province}</span>
                            :
                            <span className="text-red-300">{t('no_address')}</span>
                        }
                    </div>

                    {statusInfor && (
                        <>
                            <div className='flex flex-row items-center space-x-6'>
                                <div className='flex flex-row items-center space-x-1'>
                                    <IconBase icon='gender-outline' size={16} />
                                    <span className='font-normal text-black'> {t('gender')}:{' '}
                                        {detail?.gender === GENDER_TYPE.FEAMALE && t('female')}
                                        {detail?.gender === GENDER_TYPE.MALE && t('male')}
                                        {detail?.gender === GENDER_TYPE.OTHER && t('other')}
                                    </span>
                                </div>

                                {detail?.age_group && (
                                    <div className='flex flex-row items-center space-x-1'>
                                        <IconBase icon='age-outline' size={16} />
                                        <span className='font-normal text-black'>{t('age')}: {detail?.age_group}</span>
                                    </div>
                                )}
                            </div>
                            {(detail?.acc_facebook_link || detail?.acc_zalo_link || detail?.acc_line_link) && (
                                <div className='flex flex-row items-center space-x-1'>
                                    <IconBase icon='social-outline' size={16} color={"transparent"} />
                                    <span className='font-normal text-black'>{t('social')}: </span>

                                    {detail?.acc_facebook_link && (
                                        <a href={detail?.acc_facebook_link}>
                                            <IconBase icon='facebook-outline' size={14} color={"transparent"} />
                                        </a>
                                    )}

                                    {detail?.acc_zalo_link && (
                                        <a href={detail?.acc_zalo_link}>
                                            <IconBase icon='zalo-outline' size={14} color={"transparent"} />
                                        </a>
                                    )}

                                    {detail?.acc_line_link && (
                                        <a href={detail?.acc_line_link}>
                                            <IconBase icon='line' size={14} color={"transparent"} />
                                        </a>
                                    )}
                                </div>
                            )}
                        </>
                    )}
                    {statusInfor && (
                        <>
                            <div className='flex flex-row items-center space-x-6'>
                                <div className='flex flex-row items-center space-x-1'>
                                    <IconBase icon='clock-outline' size={16} />
                                    <span className='font-normal text-black'>
                                        {t('created_at')}: {moment(detail?.created_at).format('DD/MM/YYYY')}
                                    </span>
                                </div>

                                {detail?.imported_at && detail.imported_at !== "0000-00-00 00:00:00" && (
                                    <div className='flex flex-row items-center space-x-1'>
                                        <IconBase icon='clock-outline' size={16} />
                                        <span className='font-normal text-black'>
                                            {t('imported_at')}: {moment(detail?.imported_at).format('DD/MM/YYYY')}
                                        </span>
                                    </div>
                                )}
                            </div>
                            <div className='flex flex-row items-center space-x-6'>
                                {detail?.assign_at && detail.assign_at !== "0000-00-00 00:00:00" && (
                                    <div className='flex flex-row items-center space-x-1'>
                                        <IconBase icon='clock-outline' size={16} />
                                        <span className='font-normal text-black'>
                                            {t('assign_at')}: {moment(detail?.assign_at).format('DD/MM/YYYY')}
                                        </span>
                                    </div>
                                )}

                                {detail?.callback_at && detail.assign_at !== "0000-00-00 00:00:00" && (
                                    <div className='flex flex-row items-center space-x-1'>
                                        <IconBase icon='clock-outline' size={16} />
                                        <span className='font-normal text-black'>
                                            {t('callback_at')}: {moment(detail?.callback_at).format('DD/MM/YYYY')}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
            <DetailContactModal
                type={typeUpdateContact ? [typeUpdateContact] : undefined}
                ref={modalRef}
            />
        </div >
    );
}

const dataDropdown = [
    {
        key: 100,
        title: 'update_contact_source'
    },
    {
        key: TYPE_CONTACT_SELECT.ADDRESS,
        title: 'update_address'
    },
    {
        key: TYPE_CONTACT_SELECT.COMPANY,
        title: 'update_job'
    },
    {
        key: TYPE_CONTACT_SELECT.RELATIONSHIP,
        title: 'update_relationship'
    }
]

interface IProps2 {
    context?: any;
    openModalUpdate?: (key: TYPE_CONTACT_SELECT) => void;
}

const MoreDropdownUpdate = ({ context, openModalUpdate }: IProps2) => {
    const [t] = useTranslation("contact", { keyPrefix: "detail_contact" });
    const [openModal, setOpenModal] = useState(false);
    const [isActiveDropdown, setActiveDropdown] = useState(false);
    return <>
        <Dropdown
            trigger={['hover']}
            open={isActiveDropdown}
            placement="bottomLeft"
            onOpenChange={() => setActiveDropdown(false)}
            dropdownRender={() => <div
                className="flex flex-col py-1.5 min-w-[200px] border-x border-b shadow-[0_4px_16px_0px_#00000026] text-gray-700 bg-white rounded"

            >
                {dataDropdown.map(item => (
                    <span
                        onClick={e => {
                            if (item.key === 100) {
                                e.stopPropagation()
                                setOpenModal(true)
                            } else {
                                openModalUpdate && openModalUpdate(Number(item.key))
                            }
                            setActiveDropdown(false)
                        }}
                        key={item.key}
                        className="py-2 px-3 text-lmd text-gray-700 hover:bg-gray-50 cursor-pointer"
                    >
                        {t(item.title)}
                    </span>
                ))}
            </div >}
        >
            <button
                onClick={() => setActiveDropdown(!isActiveDropdown)}
                className="hover:text-blue-400 text-gray-500 w-[28px] h-[28px] flex items-center justify-center rounded-full hover:bg-gray-100"
            >
                <IconBase icon="more-2" size={16} color={"currentColor"} />
            </button>
        </Dropdown >
        {openModal && <ModalUpdateSourceContact
            openModal={openModal}
            setOpen={setOpenModal}
            context={context}
        />}
    </>
}