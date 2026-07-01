import { Modal } from "antd";
import { ContactPointVendorContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useReducer } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";
import { SelectCityDistrictWard } from "web-container";
import './modal-create-contact-point-vendor-detail.css';

interface IProps {
    setOpen: (value: boolean) => void;
    open: boolean;
    context: any
}
export const ModalCreateContactPointVendorDetail = observer(({ open, setOpen, context }: IProps) => {
    const { resetForm } = useContext(context) as ContactPointVendorContextType;

    return (
        <Modal
            closable={false}
            open={open !== undefined}
            style={{ height: '100vh' }}
            zIndex={9999}
            footer={null}
            onCancel={() => {
                resetForm();
                setOpen(false);
            }}
            className="custome-modal-add-contact-point-vendor-detail"
        >
            <ContentModal
                onCloseModal={setOpen}
                context={context}
            />
        </Modal>
    )
})

const ContentModal = observer(({ onCloseModal, context }) => {
    const [t, i18n, ready] = useTranslation("vendor", { keyPrefix: "detail" });
    const [_, forceUpdate] = useReducer(x => x + 1, 0)
    const { itemUpdate, dataCreate, onCreateContactPointVendor, onUpdateContactPointVendor, onValidate, resetForm, onRefresh } = useContext(context) as ContactPointVendorContextType;


    const onSubmit = async () => {
        await showLoading()
        if (await onValidate()) {
            let resApi: any
            if (itemUpdate) {
                resApi = await onUpdateContactPointVendor()
            } else {
                resApi = await onCreateContactPointVendor()

            }
            if (resApi.status) {
                resetForm()
                onCloseModal(false)
                Toast(resApi.message, "success")
                await onRefresh()
            } else {
                Toast(resApi.message, "error")
            }
        }
        await hideLoading()
    }
    return (
        <div className='flex flex-col w-full h-ful text-gray-900 justify-between '>
            <div className="p-4 flex items-center justify-between">
                <span className="text-llg font-medium">{itemUpdate ? t("update_contact_point") : t("add_contact_point")}</span>
                <button className="" onClick={() => {
                    resetForm();
                    onCloseModal(false)
                }}>
                    <IconBase icon='close-outline' size={20} color={Colors.gray[900]} />
                </button>
            </div>
            <div className="flex flex-col gap-1.5 border-y border-gray-100 h-[276px] p-3">
                <div className="flex gap-2 ">
                    <span className="w-[70px] flex-none text-end text-md font-medium ">{t("full_name")}:</span>
                    <div className="flex flex-col gap-1 w-full">
                        <input
                            type="text"
                            className="w-full border-b border-gray-100 h-[22px] outline-none focus:border-blue-500"
                            placeholder={t('enter_name')!}
                            value={dataCreate?.name}
                            onChange={e => dataCreate!.name = e.target.value}
                        />
                        {dataCreate?.errorName && <span className="text-lxs text-red-300 ">{t('err_name')}</span>}
                    </div>
                </div>
                <div className="flex gap-2">
                    <span className="w-[70px] flex-none text-end text-md font-medium">{t("phone_number")}:</span>
                    <div className="flex flex-col gap-1 w-full">
                        <input
                            type="text"
                            className="w-full border-b border-gray-100 h-[22px] outline-none focus:border-blue-500"
                            placeholder={t('enter_phone_number')!}
                            value={dataCreate?.phone_number}
                            onChange={e => dataCreate!.phone_number = e.target.value}
                        />
                        {dataCreate?.errorPhoneNumber && <span className="text-lxs text-red-300 ">{t('err_phone')}</span>}
                    </div>

                </div>
                <div className="flex gap-2">
                    <span className="w-[70px] flex-none text-end text-md font-medium">{t("email")}:</span>
                    <div className="flex flex-col gap-1 w-full">
                        <input
                            type="text"
                            className="w-full border-b border-gray-100 h-[22px] outline-none focus:border-blue-500"
                            placeholder={t('enter_email')!}
                            value={dataCreate?.email}
                            onChange={e => dataCreate!.email = e.target.value}
                        />
                        {dataCreate?.errorEmail && <span className="text-lxs text-red-300 ">{t('err_email')}</span>}
                    </div>
                </div>
                <div className="flex gap-2">
                    <span className="w-[70px] flex-none text-end text-md font-medium">{t("address")}:</span>
                    <div className="flex flex-col gap-1 w-full">
                        <input
                            type="text"
                            className="w-full border-b border-gray-100 h-[22px] outline-none focus:border-blue-500"
                            placeholder={t('enter_address')!}
                            value={dataCreate?.address}
                            onChange={e => dataCreate!.address = e.target.value}
                        />
                        {dataCreate?.errorAddress && <span className="text-lxs text-red-300 ">{t('err_address')}</span>}
                    </div>

                </div>
                <div className="flex gap-2">
                    <span className="w-[70px] flex-none text-end text-md font-medium"></span>
                    <div className="flex flex-col gap-1 w-full">
                        <SelectCityDistrictWard
                            placeholder={t("enter_address2")!}
                            onSelect={(province, district, ward) => {
                                dataCreate!.district = district.name
                                dataCreate!.province = province.name
                                dataCreate!.ward = ward.name
                                dataCreate!.district_gso_id = district.gso_id
                                dataCreate!.province_gso_id = province.gso_id
                                dataCreate!.ward_gso_id = ward.gso_id
                                forceUpdate();
                            }}
                            provinceProps={dataCreate?.province}
                            districtProps={dataCreate?.district}
                            wardProps={dataCreate?.ward}
                            displayValue={dataCreate?.province ? `${dataCreate?.ward} - ${dataCreate?.district} - ${dataCreate?.province}` : undefined}
                        />
                        {dataCreate?.errorDistrict && <span className="text-lxs text-red-300 ">{t('err_address2')}</span>}
                    </div>
                </div>

                <div className="flex gap-2">
                    <span className="w-[70px] flex-none text-end text-md font-medium">{t("position")}:</span>
                    <input
                        type="text"
                        className="w-full border-b border-gray-100 h-[22px] outline-none focus:border-blue-500"
                        placeholder={t('enter_position')!}
                        value={dataCreate?.position}
                        onChange={e => dataCreate!.position = e.target.value}
                    />
                </div>

            </div>
            <div className="flex items-center justify-end gap-3 px-3 h-[52px]">
                <button
                    className="px-3 py-1"
                    onClick={() => {
                        resetForm()
                        onCloseModal(false)
                    }}
                >
                    {t('cancel')}
                </button>
                <button
                    onClick={() => onSubmit()}
                    className=" bg-blue-600 text-white flex items-center px-3 py-1 gap-2 rounded-sm"
                >
                    <IconBase icon={itemUpdate ? 'complete' : 'add-outline'} size={14} color={Colors.white} />
                    <span>{itemUpdate ? t('update') : t("add_new")}</span>
                </button>
            </div>
        </div>
    )
})

