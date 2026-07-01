import { Modal } from "antd";
import classNames from "classnames";
import { ContactsContextType, useContactDetailContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useContext, useMemo, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import './modal-update-source-contact.css';
interface IProps {
    setOpen: (value: boolean) => void;
    openModal: boolean;
    context?: any;
}

export const ModalUpdateSourceContact = observer(({ setOpen, openModal, context }: IProps) => {

    const handleCloseModal = (e) => {
        setOpen(false)
    }
    return (
        <Modal
            closable={false}
            open={openModal !== undefined}
            style={{ height: '100vh' }}
            zIndex={9999}
            footer={null}
            onCancel={() => {
                setOpen(false);
            }}
            className="custome-modal-update-source-contact"
        >
            <ContentModal
                onCloseModal={setOpen}
                handleCloseModal={handleCloseModal}
                context={context}
            />
        </Modal>
    )
});

const ContentModal = observer(({ onCloseModal, handleCloseModal, context }) => {
    const [t] = useTranslation('contact', { keyPrefix: 'detail_contact' })
    const [checked, setChecked] = useState<any>([])
    const { cacheStore } = useCoreStores()
    const { detail, getDetail, onUpdateContact } = useContactDetailContext();
    const { onRefresh } = useContext(context) as ContactsContextType;
    const [, forceUpdate] = useReducer(x => x + 1, 0)


    useMemo(() => {
        if (detail?.source) {
            setChecked(detail?.source)
        }
    }, [detail])

    const handleCheck = (code: string = '') => {
        setChecked(prev => {
            if (prev?.includes(code)) {
                return prev.filter((item: any) => item !== code)
            }
            return [...prev, code]
        })
    }

    const onUpdate = async () => {
        try {
            showLoading();
            if (detail) {
                detail.source = checked;
                let res = await onUpdateContact(detail);
                if (res.Status) {
                    handleCloseModal();
                    Toast(res.Message || "", 'success');
                    getDetail(String(detail?.id));
                    forceUpdate();
                    onRefresh();
                }
            }
        } catch (error) {
            console.log("ERROR", error)
            Toast(error as string, 'error');
        } finally {
            hideLoading();
        }
    }

    console.log("DETAIL DATA", detail)
    return (
        <div className='flex flex-col w-full h-full ' onClick={e => e.stopPropagation()}>
            <div className='flex flex-row justify-between items-center h-[52px] w-full border-b p-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{t("update_source_contact")}</span>
                <div onClick={() => onCloseModal(false)}>
                    <IconBase icon='close-outline' className="cursor-pointer" size='18' color={Colors.black} />
                </div>
            </div>
            <div className="w-full h-full flex flex-col bg-white overflow-y-auto text-lmd text-gray-700">
                <div className="flex items-center justify-between px-4 py-3">
                    <span className="w-[40%] flex-none">{t('source')}</span>
                    <span className="w-[40%]">{t('source_code')}</span>
                    <span className="w-[20%] flex-none text-center">{t('choose')}</span>
                </div>
                {cacheStore?.sources?.map((item, index) => {
                    return (
                        <div
                            onClick={() => handleCheck(item?.code)}
                            key={index}
                            className="flex items-center justify-between px-4 py-2 cursor-pointer hover:bg-gray-50">
                            <div className="w-[40%] flex-none ">
                                <div
                                    style={{ width: 'fit-content' }}
                                    className={classNames("flex items-center gap-1 py-1 px-2 rounded-full border",
                                        { 'border-blue-600 text-blue-600': checked?.includes(item?.code) },
                                        { 'border-gray-200 text-gray-700': !checked?.includes(item?.code) }
                                    )}
                                >
                                    <IconBase icon={item?.logo || 'source-outline'} size='16' color={"currentColor"} />
                                    <span className={`${checked?.includes(item?.code) ? 'text-blue-600' : 'text-gray-700'}`}>{item?.name}</span>
                                </div>
                            </div>
                            <span className="w-[40%]">{item?.code}</span>
                            <div className="w-[20%] flex-none text-center">
                                <IconBase icon={checked?.includes(item?.code) ? 'verified-outline' : 'round'} size='16' color={checked?.includes(item?.code) ? Colors.blue[600] : Colors.gray[700]} />
                            </div>
                        </div>
                    )
                })}
            </div>
            <div className="flex justify-end items-center gap-3 px-3 py-2.5 border-t border-gray-100">
                <ButtonBase
                    label={t("cancel")!}
                    size='xs'
                    template='ActionBlueNoBorder'
                    onClick={(e) => {
                        handleCloseModal(e)
                    }}
                />
                <ButtonBase
                    label={t("confirm")!}
                    iconLeft='complete'
                    size='small'
                    template='ActionBlue'
                    onClick={(e) => {
                        onUpdate()
                    }}
                />
            </div>
        </div>
    )
})