
import { ContactsContext, ContactsContextType, useSendEmailContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";

export const ReceiverEmailContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'template_email' });
    const { dataSelect, setDataSelect, setItemUpdate, setCreate, itemUpdate, setIsOpenEmail, onRefresh } = useContext(ContactsContext) as ContactsContextType;
    const { dataEmail, onSendEmailContact } = useSendEmailContext();
    const onUpdateItemContact = (item) => {
        setItemUpdate(item);
        setCreate(true);
    }

    const onSendEmail = async () => {
        if (dataSelect.length === 0) return Toast(t("not_receiver"), "error");
        if (!dataEmail?.selected_preview?.name) return Toast(t("error_name_email"), "error");
        if (!dataEmail?.selected_preview?.template_text) return Toast(t("error_content_email"), "error");
        if (dataSelect.filter(item => item.email !== undefined && item.email !== "" && item.email !== null).length === 0) return Toast(t("no_contact_receiver"), "error");
        showLoading()
        let res = await onSendEmailContact();
        hideLoading()
        if (res.status) {
            setIsOpenEmail(false);
            dataSelect.length = 0;
            dataEmail.selected_preview = undefined;
            Toast(res.message, "success");
        } else {
            Toast(res.message, "error");
        }
    }


    return (
        <div className=" w-[631px] h-full border-l">
            <div className=" p-2 border-b w-full flex flex-row justify-between items-center">
                <span className=" font-medium ">{t("receiver")} ({dataSelect.length})</span>
                <ButtonBase onClick={onSendEmail} iconLeft="send-outline" label={t("send")!} size="xs" template="ActionBlue" />
            </div>

            {dataSelect.map((item, index) => (
                <div key={index} className="relative group p-2 border-b w-full flex flex-col">
                    <span className=" font-medium ">{item.fullname}</span>
                    {!item.email && <span className=" ">
                        <IconBase icon="warning" size={14} color={Colors.orange[400]} />
                        <span> {t("not_email")} </span>
                        <button onClick={() => onUpdateItemContact(item)} className=" text-blue-400">{t("add_email")}</button>
                        <span> {t("is_send")} </span>
                    </span>}
                    {item.email && <span className="  "><IconBase icon="mail-outline" size={14} color={Colors.gray[600]} />  {item.email}</span>}
                    <button
                        onClick={() => {
                            setDataSelect(dataSelect.filter(x => x.id !== item.id));
                        }}
                        className="absolute right-2 top-4 invisible group-hover:visible text-gray-500 hover:text-red-300">
                        <IconBase icon="delete-outline" size={16} color="currentColor" />
                    </button>
                </div>
            ))}
        </div>
    )
})
