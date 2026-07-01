import { Dropdown, Modal, Tooltip } from "antd";
import classNames from "classnames";
import { checkPermission, GroupCodeKey, PermissionShortKey, validatePhoneNumber } from "core-common";
import { ContactsContextType, useContactDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
const { confirm } = Modal

interface IProps {
    context: any;
}

export const InforPhoneContactCustomer = observer(({ context }: IProps) => {
    const [t] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const { detail, setDetail, getDetail, onUpdateContact } = useContactDetailContext();
    const [isAddPhone, setAddPhone] = useState(false);
    const [editPhoneIndex, setEditPhoneIndex] = useState<number | null>(null); // Sử dụng để lưu chỉ số của item đang chỉnh sửa

    const [phone, setPhone] = useState<string>('');
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const phoneRef = useRef<HTMLInputElement>(null);
    const isSelectingDropdown = useRef(false);
    const { onUpdateContactLocal } = useContext(context) as ContactsContextType;

    const phoneEdit = useRef<HTMLInputElement>(null);

    const onUpdate = async () => {
        if (!detail!.phone_list.find(x => x === detail!.phone_default)) {
            if (detail!.phone_list.length > 0)
                detail!.phone_default = detail!.phone_list[0];
            else
                detail!.phone_default = undefined;
        }
        let res = await onUpdateContact(detail);
        console.log(res)
        if (res.Status) {
            setDetail(res?.Data?.data)
            forceUpdate();
        }
        onUpdateContactLocal(detail?.id!, detail!);
    };

    const onAddNewPhone = () => {
        setAddPhone(false);
        if (!phone) return;
        detail!.phone_list = [...detail?.phone_list || [], phone];
        setPhone(''); // Clear input after adding
        onUpdate();
    };

    const onDeletePhone = (index: number) => {
        confirm({
            title: t("notification"),
            content: t('confirm_delete_phone'),
            onOk() {
                detail!.phone_list.splice(index, 1);
                onUpdate();
                forceUpdate();
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    };

    useEffect(() => {
        if (isAddPhone) {
            phoneRef.current?.focus();
        }
    }, [isAddPhone]);

    useEffect(() => {
        if (editPhoneIndex !== null) {
            phoneEdit.current?.focus();
        }
    }, [editPhoneIndex]);

    const onSetStateEditPhone = (value: string, index: number) => {
        setEditPhoneIndex(index); // Chỉ số của item đang được chỉnh sửa
        setPhone(value);
    };

    const onSaveEditPhone = () => {
        if (editPhoneIndex !== null) {
            detail!.phone_list[editPhoneIndex] = phone;
            setEditPhoneIndex(null); // Reset index sau khi lưu
            setPhone(''); // Clear input after saving
            onUpdate();
        }
    };

    return (
        <div className="group2 px-2 py-1 hover:bg-gray-50 rounded-sm">
            <div className="flex flex-row space-x-4 items-center">
            </div>
            <div className="flex items-center gap-2 w-full">
                <div className="flex items-center gap-1">
                    <IconBase icon='call-outline' size={16} color={"currentColor"} />
                    <span className="text-lmd">{t('phone_number_short')}:</span>
                </div>
                {detail?.phone_list && detail?.phone_list.length > 0 && (
                    <div className="flex items-center gap-3">
                        {detail?.phone_list?.map((phoneItem, index) => (
                            <div key={index}>
                                {editPhoneIndex === index ? ( // Chỉ hiển thị ô nhập khi index khớp
                                    <InputCustomeDropdown
                                        value={phone}
                                        setValue={setPhone}
                                        inputRef={phoneEdit}
                                        isSelectingDropdown={isSelectingDropdown}
                                        setAdd={() => setEditPhoneIndex(null)} // Đặt lại index khi hoàn thành
                                        onAdd={onSaveEditPhone} // Lưu thay đổi
                                    />
                                ) : (
                                    <div className="h-7 flex items-center text-gray-700 border border-gray-200 rounded-[36px] bg-white group2-hover:bg-gray-50">
                                        <span className="text-md pl-2.5 pr-1 py-0.5">{phoneItem}</span>
                                        {(checkPermission(GroupCodeKey.lead)?.find(x => x === PermissionShortKey.update)) && (
                                            <MoreDropdown
                                                value={phoneItem}
                                                index={index}
                                                onDeletePhone={onDeletePhone}
                                                onSetStateEditPhone={onSetStateEditPhone}
                                            />
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                        {!isAddPhone && (
                            <Tooltip title={t('add_phone')}>
                                <button
                                    onClick={() => setAddPhone(true)}
                                    className="hover:text-blue-400 text-blue-400 w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 invisible group2-hover:visible">
                                    <IconBase icon="add-outline" size={16} color={"currentColor"} />
                                </button>
                            </Tooltip>
                        )}
                    </div>
                )}
                {(!detail?.phone_list || detail?.phone_list.length === 0 || isAddPhone && detail?.phone_list.length < 3 && checkPermission(GroupCodeKey.lead)?.find(x => x === PermissionShortKey.update)) && (
                    <InputCustomeDropdown
                        value={phone}
                        setValue={setPhone}
                        inputRef={phoneRef}
                        isSelectingDropdown={isSelectingDropdown}
                        setAdd={setAddPhone}
                        onAdd={onAddNewPhone} // Thêm số điện thoại mới
                    />
                )}
            </div>
        </div>
    );
});
interface IProps2 {
    index: number;
    value: string;
    onDeletePhone: (index: number) => void;
    onSetStateEditPhone: (value: string, index: number) => void;
}

const MoreDropdown = observer(({ index, value, onDeletePhone, onSetStateEditPhone }: IProps2) => {
    const [t] = useTranslation("contact", { keyPrefix: "detail_contact" });
    return (
        <Dropdown
            trigger={['click']}
            placement="bottomRight"
            dropdownRender={()=>
                <div
                    className="flex flex-col py-1.5 min-w-[120px] border-x border-b shadow-[0_4px_16px_0px_#00000026] text-gray-700 bg-white rounded cursor-pointer">
                    <span
                        onClick={() => onSetStateEditPhone(value, index)}
                        className="py-2 px-3 text-lmd text-gray-700 hover:bg-gray-50"
                    >{t('update')}</span>
                    <span
                        onClick={() => onDeletePhone(index)}
                        className="py-2 px-3 text-lmd text-gray-700 hover:bg-gray-50">{t('delete')}</span>
                </div >
            }
        >
            <button className="hover:text-blue-400 text-gray-500 w-[28px] h-[28px] flex items-center justify-center rounded-full hover:bg-gray-100">
                <IconBase icon="more-2" size={16} color={"currentColor"} />
            </button>
        </Dropdown>
    );
})

interface IProps3 {
    value?: string;
    setValue: (value: string) => void;
    inputRef?: any;
    isSelectingDropdown?: any;
    setAdd: (value: boolean) => void;
    onAdd: () => void;
}

const InputCustomeDropdown = ({ value, setValue, inputRef, isSelectingDropdown, setAdd, onAdd }: IProps3) => {
    const [t] = useTranslation("contact", { keyPrefix: "detail_contact" });
    const { detail } = useContactDetailContext();
    const [textColor, setTextColor] = useState('text-gray-700');
    const [disabled, setDisabled] = useState(false);

    useMemo(() => {
        if (!value || !detail?.phone_list?.includes(value)) {
            setTextColor('text-gray-700')
            setDisabled(false)
        };
        if (value && detail?.phone_list?.includes(value)) {
            setTextColor('text-red-300')
            setDisabled(true)
        }
    }, [value])

    return (
        <Dropdown
            open={validatePhoneNumber(value)}
            dropdownRender={()=>
                <div className={classNames("flex flex-col py-1.5 min-w-[120px] h-[44px] border-x border-b shadow-[0_4px_16px_0px_#00000026] text-gray-900 bg-white rounded cursor-pointer", {
                    "visible": validatePhoneNumber(value),
                    "invisible": !validatePhoneNumber(value)
                })}>
                    <button
                        onMouseDown={(e) => {
                            isSelectingDropdown.current = true;
                        }}
                        disabled={disabled}
                        onClick={e => {
                            e.stopPropagation();
                            onAdd();
                            isSelectingDropdown.current = false;
                        }}
                        className={`py-2 px-3 text-lmd flex items-center gap-1 hover:bg-gray-50 ${textColor}`}
                    >
                        {!disabled && <div className="flex items-center gap-1">
                            <IconBase icon="call-outline" size={16} color={"currentColor"} />
                            <span>{value}</span>
                        </div>}
                        {disabled && <div className="flex items-center gap-1">
                            <IconBase icon="warning" size={16} color={"currentColor"} />
                            <span>{t('phone_number_is_dupplicated')}</span>
                        </div>}
                    </button>
                </div >
            }
        >
            <input
                value={value}
                onBlur={() => {
                    if (!isSelectingDropdown.current) {
                        setAdd(false);
                    }
                    isSelectingDropdown.current = false;
                }}
                onChange={(e) => setValue(e.target.value)}
                className="w-[160px] h-[22px] focus:border-blue-300 bg-transparent border-b outline-none text-gray-900 text-md"
                ref={inputRef}
            />
        </Dropdown >
    )
}
