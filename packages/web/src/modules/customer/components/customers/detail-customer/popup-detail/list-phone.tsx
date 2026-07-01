import { mdiCheckCircleOutline } from "@mdi/js";
import { Icon } from "@mdi/react";
import { CustomerModel } from "core-model";
import { CustomerAPI } from "core-server";
import { observer } from "mobx-react";
import { useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase, InputEditing } from "web-components";
interface IProps {
    contact?: CustomerModel;
}
export const ListPhonePopupDetail = observer(({ contact }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [isAdding, setAdding] = useState<boolean>(false);
    const phoneEdit = useRef<string>();
    const phoneDefaultUpdate = useRef<string>();
    const [, forceUpdate] = useReducer(x => x + 1, 0)
    const updateCustomer = async () => {
        showLoading();
        const res = await CustomerAPI.updateCustomer(contact!.id!, contact);
        hideLoading();
        if (res.Status) {
            phoneEdit.current = undefined;
            phoneDefaultUpdate.current = undefined;
            forceUpdate();
        }
    }

    const onChangeUpdatePhone = (item, value, index) => {
        if (!phoneEdit.current) phoneEdit.current = item;
        if (contact!.phone_default == phoneEdit.current) {
            phoneDefaultUpdate.current = value;
        }
        contact!.phone_list[index] = value;
    }

    const onDelePhone = (index) => {
        contact?.phone_list?.splice(index, 1);
        updateCustomer();
    }

    return <div className="min-h-[100px] px-5 pt-2 ">
        {contact?.phone_list?.map((item, index) =>
            <div key={index} className="flex flex-row items-center group space-x-2">
                <InputEditing
                    value={item}
                    onChange={(value) => { onChangeUpdatePhone(item, value, index) }}
                    onBlur={() => {
                        if (contact!.phone_default == phoneEdit.current)
                            contact.phone_default = phoneDefaultUpdate.current;
                        updateCustomer()
                    }}
                />
                <button onClick={() => {
                    contact!.phone_default = item;
                    updateCustomer();
                }}>
                    <Icon path={mdiCheckCircleOutline} size={"20px"} color={contact?.phone_default === item ? Colors.green[400] : Colors.gray[500]} />
                </button>
                {item != contact.phone_default && <button
                    onClick={() => onDelePhone(index)}
                    className="hover:text-red-400 text-gray-500 group-hover:visible invisible">
                    <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                </button>}
            </div>
        )}
        {!isAdding && contact?.phone_list?.length === 0 &&
            <div className="w-full h-[100px] flex flex-row justify-center items-center space-x-1">
                <span className="text-gray-700 font-medium">{t('not_phone')},</span>
                <button onClick={() => setAdding(true)}>
                    <span className="text-blue-400">{t("add_new")}</span>
                </button>
            </div>
        }
        {contact?.phone_list && contact?.phone_list?.length > 0 && !isAdding &&
            <button onClick={() => setAdding(true)}>
                <span className="text-blue-400">{t("add_new")}</span>
            </button>
        }
        {isAdding &&
            <AddPhone close={() => setAdding(false)} contact={contact} refresh={forceUpdate} />
        }
    </div >
})

interface IAddProps {
    close: () => void;
    contact?: CustomerModel;
    refresh?: () => void;
}
const AddPhone = ({ close, contact, refresh }: IAddProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [phone, setPhone] = useState<string>();
    const [error, setError] = useState<string>();
    const onBlur = () => {
        if (phone) {
            contact!.phone_list = [...contact?.phone_list || [], phone]
            updateCustomer()
        }
        close()
    }

    const updateCustomer = async () => {
        const res = await CustomerAPI.updateCustomer(contact!.id!, contact);
        if (res.Status) {
            refresh && refresh();
        }
    }

    return <div className="">
        <input autoFocus
            className="focus:outline-none border-b bg-transparent w-full text-lmd"
            placeholder={t("enter_phone")!}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={onBlur}
        />
    </div>
}