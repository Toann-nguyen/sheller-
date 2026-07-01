import { DownOutlined, UpOutlined } from '@ant-design/icons';
import { Modal } from "antd";
import { DuplicationContactModel, STATUS_HISTORIES_CONTACT } from "core-model";
import { useManagementDuplicationContactContext } from 'core-modules';
import { ContactAPI } from 'core-server';
import { observer } from "mobx-react";
import moment from 'moment';
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, CollapseExtend, IconBase, Toast } from "web-components";
import { ModalHandleErrorData } from "./modal-handle-error-data/modal-handle-data";
interface IProps {
    context: any,
    item: DuplicationContactModel
}
export const ItemDuplicationContact = observer(({ context, item }: IProps) => {
    const [t] = useTranslation('filter-contact');
    const { onRefresh } = useManagementDuplicationContactContext()
    const [isOpen, setOpen] = useState<boolean>(false);
    const [oppenModal, setOpenModal] = useState<boolean>();

    const handsleRetrySorting = async () => {
        showLoading()
        let resApi = await ContactAPI.retrySorting(item.id)
        if (resApi.Status) {
            Toast(resApi.Message, 'success')
            onRefresh()
        } else {
            Toast(resApi.Message, 'error')
        }
        hideLoading()
    }

    const handleClick = () => setOpen(!isOpen)
    return <div className="w-full flex flex-col">
        <div className=" group2 w-full h-full flex flex-row p-3 items-center">
            <div className="w-1/4 flex flex-col">
                <span className="font-medium">{item.lead_name && item.lead_name}</span>
                <div className="space-x-1 ">
                    <span><IconBase icon='clock-outline' size={"14px"} /></span>
                    <span className="text-gray-700">{t("create_at")}: {moment(item.imported_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
            </div>
            <div className="w-1/5 flex flex-row space-x-1">
                <span className="text-gray-500 ">{t("action_by")}:</span>
                <span className="text-gray-700 font-medium"> {item.imported_by_name}</span>
            </div>
            <div className="w-1/6 flex flex-row ">
                {item.status === STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_ERROR && <span className=" font-medium text-red-300"> {t("error_data")}</span>}
                {item.status === STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_NOT_RESPONE && <span className=" font-medium text-red-300"> {t("fillter_fail")}</span>}
                {item.status === STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKING && <span className=" font-medium text-green-500"> {t("filling")}...</span>}
                {item.status === STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_IMPORTED && <span className=" font-medium text-blue-500"> {t("done")}</span>}
                {item.status === STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKED && <span className=" font-medium text-red-200"> {t("wait_handle")}</span>}
            </div>
            <div className="w-1/6 flex flex-row ">
                {item.status === STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_ERROR &&
                    <button className=" font-medium text-blue-300 flex" onClick={handleClick}>
                        {isOpen ? t("hidden_err") : t("see_err")}
                        {isOpen ? <div className='px-1 '>  <UpOutlined style={{ fontSize: '14px', }} /></div> : <div className='px-1 '>  <DownOutlined style={{ fontSize: '14px' }} /></div>}
                    </button>
                }
                {item.status === STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKED &&
                    <div className=''>Có {item.duplication_leads?.length} contact trùng </div>
                }

            </div>
            {item.status === STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKED &&
                <div className="w-1/5 flex flex-row items-end group2-hover:visible group2-hover:text-baseGray-60 group2-focus-within:visible invisible">
                    <ButtonBase label={t("handle_data")!} template="ActionBlueOutline" size="xs" onClick={() => setOpenModal(true)} />
                </div>
            }
            {item.status === STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_NOT_RESPONE &&
                <div className="w-1/5 flex flex-row items-end group2-hover:text-baseGray-60">
                    <ButtonBase label={t("retry")!} template="ActionBlueOutline" size="xs" onClick={() => handsleRetrySorting()} />
                </div>
            }

        </div>
        <CollapseExtend isOpen={isOpen}>
            <div className="w-full h-full bg-red-50 border-l-4 border-red-300 p-2 flex flex-col ">
                <span> {t("history_import_err")}: <span className="font-medium">#{item.id}</span></span>
                <span >{t("err")}: {item.error_message} </span>
            </div>
        </CollapseExtend>
        <Modal closable={false} open={oppenModal} style={{ height: 600 }} footer={null}
            className="handle-data"
            onCancel={() => {
                setOpenModal(false);
            }}>
            <ModalHandleErrorData setOpenModal={setOpenModal} context={context} item={item} />
        </Modal>
    </div >

})
