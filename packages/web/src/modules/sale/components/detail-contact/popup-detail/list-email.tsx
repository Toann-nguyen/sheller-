import { Dropdown } from "antd";
import { useContactDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonIcon, IconBase, InputEditing } from "web-components";
interface IProps {
}
export const ListEmailPopupDetail = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [isAdding, setAdding] = useState<boolean>(false);
    const [, forceUpdate] = useReducer(x => x + 1, 0)
    const { detail, type } = useContactDetailContext();

    return <div className="min-h-[100px] ">
        {detail?.email_list?.map((item, index) =>
            <ItemEmail item={item} index={index} refresh={forceUpdate} />
        )}
        {!isAdding && (!detail?.email_list || detail?.email_list?.length === 0) &&
            <div className="w-full h-[100px] flex flex-row justify-center items-center space-x-1">
                <span className="text-gray-700 font-medium">{t('not_email')},</span>
                <button onClick={() => setAdding(true)}>
                    <span className="text-blue-400">{t("add_new")}</span>
                </button>
            </div>
        }
        {detail?.email_list && detail?.email_list?.length > 0 && !isAdding && detail?.email_list?.length < 3 &&
            <button onClick={() => setAdding(true)}
                className="px-4 h-10 flex flex-row items-center space-x-2"
            >
                <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                <span className="text-blue-400">{t("add_new")}</span>
            </button>
        }
        {isAdding &&
            <AddEmail close={() => setAdding(false)} refresh={forceUpdate} />
        }
    </div >
})


const ItemEmail = observer(({ item, index, refresh }) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const emailEdit = useRef<string>();
    const emailDefaultUpdate = useRef<string>();
    const [, forceUpdate] = useReducer(x => x + 1, 0)
    const { detail, onUpdateContact } = useContactDetailContext();

    const updateContact = async () => {
        showLoading();
        await onUpdateContact(detail);
        hideLoading();
        emailEdit.current = undefined;
        emailDefaultUpdate.current = undefined;
        window.eventEmiter.emit('refreshDetail', { id: detail?.id });
        forceUpdate();

    }

    const onChangeUpdatePhone = (item, value, index) => {
        if (!emailEdit.current) emailEdit.current = item;
        if (detail!.email_default == emailEdit.current) {
            emailDefaultUpdate.current = value;
        }
        detail!.email_list[index] = value;
    }

    const onDelePhone = (index) => {
        detail!.email_list.splice(index, 1);
        updateContact();
        window.eventEmiter.emit('refreshDetail', { id: detail?.id });
        refresh();
    }

    return <div key={index} className="h-10 flex-none px-4 flex border-b flex-row items-center justify-between group hover:shadow-md">
        <div className="flex flex-row items-center space-x-2">
            <div className="w-[200px]">
                <InputEditing
                    value={item}
                    onChange={(value) => { onChangeUpdatePhone(item, value, index) }}
                    onBlur={() => {
                        if (detail!.email_default == emailEdit.current)
                            detail!.email_default = emailDefaultUpdate.current;
                        updateContact()
                    }}
                />
            </div>
            <div className="flex flex-row items-center space-x-1 w-[200px]">
                {detail!.email_default === item &&
                    <>
                        <IconBase icon="flag-outline" size={16} color={Colors.blue[600]} />
                        <span className="text-blue-600">{t('email_default')}</span>
                    </>
                }
            </div>
        </div>
        <div>

        </div>
        <Dropdown
            trigger={['click']}
            menu={{
                items: [
                    {
                        key: 'set_default',
                        label: t('set_default'),
                        onClick: () => {
                            detail!.email_default = item;
                            updateContact();
                        },
                        disabled: detail!.email_default === item
                    },
                    {
                        key: 'delete',
                        label: t('delete'),
                        onClick: () => onDelePhone(index),
                    },
                ],
            }}
        >
            <ButtonIcon icon="more-2" size="xs" />
        </Dropdown>
    </div>
})

interface IAddProps {
    close: () => void;
    refresh?: () => void;
}
const AddEmail = ({ close, refresh }: IAddProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const { detail, onUpdateContact } = useContactDetailContext();
    const [phone, setPhone] = useState<string>();
    const [error, setError] = useState<string>();
    const onBlur = () => {
        if (phone) {
            detail!.email_list = [...detail?.email_list || [], phone]
            updateContact()
        }
        close()
    }

    const updateContact = async () => {
        showLoading();
        await onUpdateContact(detail);
        hideLoading();
        window.eventEmiter.emit('refreshDetail', { id: detail?.id });
        refresh && refresh();

    }

    return <div className="">
        <input autoFocus
            className="focus:outline-none border-b h-10 px-4 bg-transparent w-full text-lmd"
            placeholder={t("enter_email")!}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={onBlur}
        />
    </div>
}