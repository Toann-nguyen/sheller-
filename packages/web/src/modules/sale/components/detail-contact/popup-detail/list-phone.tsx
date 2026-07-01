import { Dropdown } from "antd";
import { TYPE_CONTACT_SELECT } from "core-model";
import { useContactDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonIcon, IconBase, InputEditing, Toast } from "web-components";
interface IProps {
    onSelected?: (value: any, type?: TYPE_CONTACT_SELECT) => void;
}
export const ListPhonePopupDetail = observer(({ onSelected }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [isAdding, setAdding] = useState<boolean>(false);
    const [, forceUpdate] = useReducer(x => x + 1, 0)
    const { detail } = useContactDetailContext();
    return <div className="min-h-[100px]">
        {detail?.phone_list?.map((item, index) =>
            <ItemPhone item={item} index={index}
                onSelected={() => onSelected && onSelected(item, TYPE_CONTACT_SELECT.PHONE)}
                refresh={forceUpdate}
            />
        )}
        {!isAdding && (detail?.phone_list == null || detail?.phone_list?.length === 0) &&
            <div className="w-full h-[100px] flex flex-row justify-center items-center space-x-1">
                <span className="text-gray-700 font-medium">{t('not_phone')},</span>
                <button onClick={() => setAdding(true)}>
                    <span className="text-blue-400">{t("add_new")}</span>
                </button>
            </div>
        }
        {detail?.phone_list && detail?.phone_list?.length > 0 && !isAdding && detail?.phone_list.length < 3 &&
            <button onClick={() => setAdding(true)}
                className="px-4 h-10 flex flex-row items-center space-x-2"
            >
                <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                <span className="text-blue-400">{t("add_new")}</span>
            </button>
        }
        {isAdding &&
            <AddPhone close={() => setAdding(false)} refresh={forceUpdate} />
        }
    </div >
})

const ItemPhone = observer(({ item, index, onSelected, refresh }) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const { detail, onUpdateContact } = useContactDetailContext();
    const phoneEdit = useRef<string>();
    const phoneDefaultUpdate = useRef<string>();
    const [, forceUpdate] = useReducer(x => x + 1, 0)

    const updateContact = async () => {
        if (!detail?.phone_list?.find(x => x === detail!.phone_default)) {
            if (detail!.phone_list?.length > 0)
                detail!.phone_default = detail!.phone_list[0];
            else
                detail!.phone_default = undefined;
        }
        showLoading();
        let res = await onUpdateContact(detail);
        hideLoading();
        if (!res.Status) {
            Toast(res.Message, "error")
            return;
        }
        phoneEdit.current = undefined;
        phoneDefaultUpdate.current = undefined;
        window.eventEmiter.emit('refreshDetail', { id: detail?.id });
        forceUpdate();

    }

    const onChangeUpdatePhone = (item, value, index) => {
        if (!phoneEdit.current) phoneEdit.current = item;
        if (detail!.phone_default == phoneEdit.current) {
            phoneDefaultUpdate.current = value;
        }
        detail!.phone_list[index] = value;
    }

    const onDelePhone = (index) => {
        detail!.phone_list.splice(index, 1);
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
                        if (detail!.phone_default == phoneEdit.current)
                            detail!.phone_default = phoneDefaultUpdate.current;
                        updateContact()
                    }}
                />
            </div>
            <div className="flex flex-row items-center space-x-1 w-[200px]">
                {detail!.phone_default === item &&
                    <>
                        <IconBase icon="flag-outline" size={16} color={Colors.blue[600]} />
                        <span className="text-blue-600">{t('phone_default')}</span>
                    </>
                }
            </div>
        </div>
        <div>
            {onSelected &&
                <button
                    className="group-hover:visible invisible h-8 px-3 border rounded border-blue-600"
                    onClick={() => onSelected(item)}>
                    <span className="text-blue-600">{t("select_phone")}</span>
                </button>
            }

        </div>
        <Dropdown
            trigger={['click']}
            menu={{
                items: [
                    {
                        key: 'set_default',
                        label: t('set_default'),
                        onClick: () => {
                            detail!.phone_default = item;
                            updateContact();
                        },
                        disabled: detail!.phone_default === item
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
const AddPhone = ({ close, refresh }: IAddProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [phone, setPhone] = useState<string>();
    const { detail, onUpdateContact } = useContactDetailContext();
    const onBlur = () => {
        if (phone) {
            detail!.phone_list = [...detail?.phone_list || [], phone]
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
            placeholder={t("enter_phone")!}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={onBlur}
        />
    </div>
}