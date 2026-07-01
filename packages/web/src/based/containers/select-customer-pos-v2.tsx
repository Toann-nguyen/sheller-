import { Dropdown, Modal, Spin } from "antd";
import { CustomerModel } from "core-model";
import { CustomerListUseCase } from "core-modules";
import { CustomerAPI } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "../assets/colors";
import { ButtonBase, IconBase, InputEditing, Toast } from "../components/common";
interface IProps {
    onSelect?: (item?: CustomerModel) => void;
    placeholder?: string;
    onTriggerAddCustomer?: () => void;
    item?: CustomerModel;
    disabled?: boolean;
    id?: number;
}
export const SelectCustomerPOSContainerV2 = observer(({ id, placeholder, onSelect, item, onTriggerAddCustomer, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isFetchData, onFetchData] = useState<boolean>(true);
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const [customer, setCustomer] = useState<CustomerModel[]>([])
    const [openAdd, onOpenAdd] = useState<boolean>(false);

    useEffect(() => {
        window.eventEmiter.on("eventSelectCustomer", () => {
            setActiveDropdonw(true);
            inputRef.current.focus();
        });
        return () => {
            window.eventEmiter.off("eventSelectCustomer", () => {
                setActiveDropdonw(true);
                inputRef.current.focus();
            });
        };
    }, []);

    const getData = async () => {
        const uc = new CustomerListUseCase()
        const res = await uc.getCustomerList()
        if (res.Status) {
            setCustomer(res.Data.data);
        }
    }

    useMemo(async () => {
        if (isActiveDropdonw) {
            getData()
        }
    }, [isActiveDropdonw])


    useMemo(async () => {
        if (isActiveDropdonw) {
            onFetchData(true)
            const uc = new CustomerListUseCase()
            const res = await uc.getCustomerList({
                query: keyword,
            })
            setTimeout(() => {
                onFetchData(false)
            }, 1000)
            if (res.Status) {
                setCustomer(res.Data.data);
            }
        }
    }, [keyword])


    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveDropdonw(false)
        }, 300)
    }

    const onSelectItem = (item: CustomerModel) => {
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        let dataTemp = customer;
        return (
            <div className=" z-[999999] w-[320px] bg-white border rounded-b shadow-lg shadow-cyan-500/50">
                <div className=" flex flex-col overflow-y-auto h-[300px]"
                >
                    {dataTemp.map((obj, index) =>
                        <button
                            onClick={() => onSelectItem(obj)}
                            key={index} className="text-ellipsis items-center overflow-hidden border-b border-gray-100 flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                            <div className="flex flex-col items-start">
                                <span className="font-medium text-md">{obj?.fullname}</span>
                                <div className="flex flex-row space-x-1 line-clamp-1">
                                    {obj?.phone_number &&
                                        <span className="text-sm">{obj?.phone_number}</span>
                                    }
                                    {obj?.address &&
                                        <span className="text-sm">{obj?.address}</span>
                                    }
                                </div>
                            </div>
                        </button>
                    )
                    }

                    {
                        dataTemp.length == 0 && isFetchData &&
                        <div className="flex flex-col items-center justify-center h-[300px]">
                            <Spin />
                        </div>
                    }
                    {
                        dataTemp.length == 0 && !isFetchData &&
                        <div className="flex flex-col items-center justify-center h-[300px]">
                            <span>{t("data_not_found")}</span>
                        </div>
                    }
                </div>
                <button
                    onClick={() => {
                        onOpenAdd(true)
                        onTriggerAddCustomer && onTriggerAddCustomer()
                    }}
                    className="bg-white border-t flex h-[40px] w-full justify-center items-center gap-1 text-blue-400">
                    <IconBase
                        icon="add-outline"
                        size={12}
                        color={Colors.blue[400]}
                    />
                    <span className="text-lmd">{t("add_new")}</span>
                </button>
            </div>
        )
    }

    const renderView = () => {
        let object = item;
        if (!item) {
            object = customer.find(x => x.id === id);
        }
        return (
            <div className="relative w-full group2 flex flex-col items-start space-y-2">
                <button onClick={(e) => {
                    onSelect && onSelect(undefined)
                }}>
                    <InputEditing
                        disabled={disabled}
                        value={object?.fullname}
                        onChange={(value) => {

                        }}
                    />
                </button>
            </div>
        )
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                disabled={disabled}
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomLeft'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value)
                }}
            >
                {(item || id) ? (
                    <div className="w-full">
                        {renderView()}
                    </div>
                )
                    :
                    <input
                        autoFocus

                        placeholder={placeholder || t('choice') || ""}
                        ref={inputRef}
                        onBlur={onBlurChange}
                        onChange={(e) => {
                            onChangeKeyword(e.target.value)
                        }}
                        className={`focus:outline-none placeholder-gray-700 bg-transparent text-black text-md
                    border-b-[1px] border-gray-100 w-full hover:none`}
                        // onFocus={() => {
                        //     setActiveDropdonw(true);
                        // }}
                        onClick={(e) => {
                            e.stopPropagation();
                        }}
                    />
                }
            </Dropdown>
            {!onTriggerAddCustomer && <Modal open={openAdd} footer={null} closable={false}>
                <ModalAddCustomer onClose={() => { onOpenAdd(false) }} refreshList={getData}
                    onSelect={onSelect}
                />
            </Modal>}
        </div>
    );
})

const ModalAddCustomer = ({ onClose, refreshList, onSelect }) => {
    const [t] = useTranslation("customer", { keyPrefix: "create_customer" })
    const [name, setName] = useState<string>();
    const [email, setEmail] = useState<string>();
    const [phone, setPhone] = useState<string>();

    const validate = () => {
        if (!name) {
            Toast(t("err_name"), "error");
            return false;
        }
        if (!email && !phone) {
            Toast(t("error_phone_or_email"), "error");
            return false;
        }
        return true;
    }
    const onSubmit = async () => {
        if (!validate()) {
            return;
        }
        let param = {
            name,
            email,
            phone,
        }
        const res = await CustomerAPI.createCustomer(param);
        if (res.Status) {
            onClose();
            Toast(t("success_create_new_customer"), "success");
            refreshList();
            onSelect(res.Data.data);
        } else {
            Toast(res.Message, "error");
        }
    }

    return <div>
        <div className="w-full flex flex-row items-center justify-center">
            <span className="font-medium text-lg">{t("title")}</span>
        </div>
        <div className="flex flex-col space-y-2">
            <input placeholder={t("enter_name")!}
                onChange={(e) => setName(e.target.value)}
                className="focus:outline-none border-b bg-transparent focus:ring-2 focus:ring-transparent w-full hover:none"
            />
            <input placeholder={t("enter_email")!}
                onChange={(e) => setEmail(e.target.value)}
                className="focus:outline-none border-b bg-transparent focus:ring-2 focus:ring-transparent w-full hover:none"
            />
            <input placeholder={t("enter_phone")!}
                onChange={(e) => setPhone(e.target.value)}
                className="focus:outline-none border-b bg-transparent focus:ring-2 focus:ring-transparent w-full hover:none"
            />
        </div>
        <div className="flex flex-row justify-end space-x-4 mt-4">
            <ButtonBase label={t('cancel')!} template="ActionBase" size="xs" onClick={onClose} />
            <ButtonBase label={t('add_new')!} template="ActionGreen" size="xs"
                onClick={onSubmit}
            />
        </div>
    </div>
}



