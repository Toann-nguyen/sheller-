import { Dropdown, Modal, Tooltip } from "antd";
import classNames from "classnames";
import { checkPermission, GroupCodeKey, PermissionShortKey, ValidateEmail } from "core-common";
import { ContactsContextType, useContactDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
const { confirm } = Modal

interface IProps {
    context: any;
}

export const InforEmailContactCustomer = observer(({ context }: IProps) => {
    const [t] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const { detail, getDetail, onUpdateContact } = useContactDetailContext();
    const [isAddMail, setAddMail] = useState(false);
    const [editMailIndex, setEditMailIndex] = useState<number | null>(null); // Sử dụng để lưu chỉ số của item đang chỉnh sửa

    const [mail, setMail] = useState<string>('');
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const mailRef = useRef<HTMLInputElement>(null);
    const isSelectingDropdown = useRef(false);
    const { onUpdateContactLocal } = useContext(context) as ContactsContextType;

    const mailEdit = useRef<HTMLInputElement>(null);

    const onUpdate = async () => {
        if (!detail!.email_list.find(x => x === detail!.email_default)) {
            if (detail!.email_list.length > 0)
                detail!.email_default = detail!.email_list[0];
            else
                detail!.email_default = undefined;
        }
        let res = await onUpdateContact(detail);
        if (res.Status) {
            forceUpdate();
        }
        onUpdateContactLocal(detail?.id!, detail!);
    };

    const onAddNewMail = () => {
        setAddMail(false);
        if (!mail) return;
        detail!.email_list = [...detail?.email_list || [], mail];
        setMail(''); // Clear input after adding
        onUpdate();
    };

    const onDeleteMail = (index: number) => {
        confirm({
            title: t("notification"),
            content: t('confirm_delete_email'),
            onOk() {
                detail!.email_list.splice(index, 1);
                onUpdate();
                forceUpdate();
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    };

    useEffect(() => {
        if (isAddMail) {
            mailRef.current?.focus();
        }
    }, [isAddMail]);

    useEffect(() => {
        if (editMailIndex !== null) {
            mailEdit.current?.focus();
        }
    }, [editMailIndex]);

    const onSetStateEditMail = (value: string, index: number) => {
        setEditMailIndex(index); // Chỉ số của item đang được chỉnh sửa
        setMail(value);
    };

    const onSaveEditMail = () => {
        if (editMailIndex !== null) {
            detail!.email_list[editMailIndex] = mail;
            setEditMailIndex(null); // Reset index sau khi lưu
            setMail(''); // Clear input after saving
            onUpdate();
        }
    };

    return (
        <div className="group2 px-2 py-1 hover:bg-gray-50 rounded-sm">
            <div className="flex flex-row space-x-4 items-center">
            </div>
            <div className="flex items-center gap-2 w-full">
                <div className="flex items-center gap-1">
                    <IconBase icon='mail-outline' size={16} color={"currentColor"} />
                    <span className="text-lmd">Email:</span>
                </div>

                {detail?.email_list && detail?.email_list.length > 0 && (
                    <div className="flex items-center gap-3">
                        {detail?.email_list?.map((mailItem, index) => (
                            <div key={index}>
                                {editMailIndex === index ? ( // Chỉ hiển thị ô nhập khi index khớp
                                    <InputCustomeDropdown
                                        value={mail}
                                        setValue={setMail}
                                        inputRef={mailEdit}
                                        isSelectingDropdown={isSelectingDropdown}
                                        setAdd={() => setEditMailIndex(null)} // Đặt lại index khi hoàn thành
                                        onAdd={onSaveEditMail} // Lưu thay đổi
                                    />
                                ) : (
                                    <div className="h-7 flex items-center text-gray-700 border border-gray-200 rounded-[36px] bg-white group2-hover:bg-gray-50">
                                        <span className="text-md pl-2.5 pr-1 py-0.5">{mailItem}</span>
                                        {(checkPermission(GroupCodeKey.lead)?.find(x => x === PermissionShortKey.update)) && (
                                            <MoreDropdown
                                                value={mailItem}
                                                index={index}
                                                onDeleteMail={onDeleteMail}
                                                onSetStateEditMail={onSetStateEditMail}
                                            />
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                        {!isAddMail && (
                            <Tooltip title={t('add_email')}>
                                <button
                                    onClick={() => setAddMail(true)}
                                    className="hover:text-blue-400 text-blue-400 w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 invisible group2-hover:visible">
                                    <IconBase icon="add-outline" size={16} color={"currentColor"} />
                                </button>
                            </Tooltip>
                        )}
                    </div>
                )}
                {(!detail?.email_list || detail?.email_list.length === 0 || isAddMail && detail?.email_list.length < 3 && checkPermission(GroupCodeKey.lead)?.find(x => x === PermissionShortKey.update)) && (
                    <InputCustomeDropdown
                        value={mail}
                        setValue={setMail}
                        inputRef={mailRef}
                        isSelectingDropdown={isSelectingDropdown}
                        setAdd={setAddMail}
                        onAdd={onAddNewMail} // Thêm số điện thoại mới
                    />
                )}
            </div>
        </div>
    );
});

interface IProps2 {
    index: number;
    value: string;
    onDeleteMail: (index: number) => void;
    onSetStateEditMail: (value: string, index: number) => void;
}

const MoreDropdown = observer(({ index, value, onDeleteMail, onSetStateEditMail }: IProps2) => {
    const [t] = useTranslation("contact", { keyPrefix: "detail_contact" });
    return (
        <Dropdown
            trigger={['click']}
            placement="bottomRight"
            dropdownRender={()=>
                <div
                    className="flex flex-col py-1.5 min-w-[120px] border-x border-b shadow-[0_4px_16px_0px_#00000026] text-gray-700 bg-white rounded cursor-pointer">
                    <span
                        onClick={() => onSetStateEditMail(value, index)}
                        className="py-2 px-3 text-lmd text-gray-700 hover:bg-gray-50"
                    >{t('update')}</span>
                    <span
                        onClick={() => onDeleteMail(index)}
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
        if (!value || !detail?.email_list?.includes(value)) {
            setTextColor('text-gray-700')
            setDisabled(false)
        };
        if (value && detail?.email_list?.includes(value)) {
            setTextColor('text-red-300')
            setDisabled(true)
        }
    }, [value])
    return (
        <Dropdown
            open={ValidateEmail(value)}
            dropdownRender={()=>
                <div className={classNames("flex flex-col py-1.5 min-w-[120px] h-[44px] border-x border-b shadow-[0_4px_16px_0px_#00000026] text-gray-900 bg-white rounded cursor-pointer", {
                    "visible": ValidateEmail(value),
                    "invisible": !ValidateEmail(value)
                })}>
                    <button
                        onMouseDown={(e) => {
                            isSelectingDropdown.current = true;
                        }}
                        onClick={e => {
                            e.stopPropagation();
                            onAdd();
                            isSelectingDropdown.current = false;
                        }}
                        className={`py-2 px-3 text-lmd flex items-center gap-1 hover:bg-gray-50 ${textColor}`}
                    >
                        {disabled && <div className="flex items-center gap-1">
                            <IconBase icon="warning" size={16} color={"currentColor"} />
                            <span>{t('email_is_dupplicated')}</span>
                        </div>}
                        {!disabled && <div className="flex items-center gap-1">
                            <IconBase icon="mail-outline" size={16} color={"currentColor"} />
                            <span>{value}</span>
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
