import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Modal } from "antd";
import classNames from "classnames";
import { PackageSelectToHandOver } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from 'react-i18next';
import { Colors } from "web-assets";
import { ButtonBase, IconBase, ImageView } from "web-components";
import "./modal-waning-select-many-shippartner.css";

interface IProps {
    icon: string
    data: PackageSelectToHandOver[]
    message: string
    isOpenModal: boolean
    onCloseModal: (value: boolean) => void
    onConfirm: (e: Event, value?: PackageSelectToHandOver) => void;
    onCancel: () => void
}

export const ModalWarningSelectMutipleShippingPartner = observer(({ onConfirm, icon, data, onCancel, onCloseModal, message, isOpenModal }: IProps) => {
    const [t, i18n, ready] = useTranslation("common");
    const [itemSelect, setItemSelect] = useState<PackageSelectToHandOver>()


    return (
        <Modal
            closable={false}
            open={isOpenModal}
            footer={null}
            className='ant-modal-waning-select-many-shippartner'
        >
            <div className='w-full h-full flex flex-col'>
                <div className="w-full h-[52px] flex flex-row justify-between items-center px-4 border-b border-gray-100">
                    <span className="text-llg font-medium">{t("notify")}</span>
                    <button
                        onClick={() => {
                            onCloseModal(false);
                        }}
                    >
                        <IconBase icon="close-outline" size={21} />
                    </button>
                </div>
                <div className="flex flex-col items-center justify-center space-y-3 px-4 pt-4 pb-5 w-full ">
                    <div className="flex flex-row space-x-1 items-center">
                        <IconBase icon={icon} size={21} color={Colors.orange[400]} />
                        <span className="text-llg text-orange-400">{t("note")}</span>
                    </div>
                    <span className="text-md text-center">
                        {message}
                    </span>
                </div>
                <div className="flex flex-col px-4 space-y-2 pb-5">
                    {data?.map((item, index) =>
                        <button
                            onClick={() => {
                                setItemSelect(item)
                            }}
                            className={classNames("flex items-center justify-between py-1 px-2",
                                { "bg-blue-50": itemSelect?.shippingPartner?.id == item.shippingPartner?.id }
                            )}
                            key={index}>
                            <div className="flex flex-row space-x-3 items-center">
                                {itemSelect?.shippingPartner?.id !== item.shippingPartner?.id ?
                                    <Icon path={mdiRadioboxBlank}
                                        size={"20px"} color={Colors.gray[800]}
                                    />
                                    :
                                    <Icon path={mdiRadioboxMarked}
                                        size={"20px"} color={Colors.blue[600]}
                                    />
                                }
                                {item.shippingPartner?.image_ids && item.shippingPartner?.image_ids.length > 0 ?
                                    <ImageView id={item.shippingPartner.image_ids[0]} className="aspect-[3/1] h-[32px]" />
                                    :
                                    <img className="aspect-[3/1] h-[32px] border object-cover"
                                        src="/images/logo.png"
                                    />
                                }
                                {Number(item.shippingPartner?.is_integrated) == 0 && <IconBase icon="integration-outline" size={15} color={Colors.green[600]} />}
                                {Number(item.shippingPartner?.is_integrated) == 1 && <div className="invisible">1</div>}
                            </div>
                            <span>{item.packageSelected.length} {t("package")}</span>
                        </button>
                    )}

                </div>
                <div className="flex flex-row items-center h-[56px] justify-end space-x-3 px-2 py-3 border-t-[1px]">
                    <ButtonBase
                        className="w-[141px] flex flex-none justify-center"
                        template='ActionOrangeOutline'
                        size='medium'
                        label={t('cancel') || ''}
                        onClick={() => onCancel && onCancel()}
                    />
                    <ButtonBase
                        className="w-[141px] flex flex-none justify-center"
                        template='ActionBlue'
                        size='medium'
                        label={t('confirm') || ''}
                        onClick={(e) => onConfirm && onConfirm(e, itemSelect)}
                    />
                </div>
            </div>
        </Modal>

    );
})