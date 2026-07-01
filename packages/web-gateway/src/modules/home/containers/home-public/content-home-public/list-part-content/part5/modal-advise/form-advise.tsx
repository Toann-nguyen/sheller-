import { Dropdown } from "antd"
import classNames from "classnames"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { hideLoading, showLoading } from "src/base/base-temp/action-loading"
import { SALE_URL } from "src/base/configs"
import { Colors } from "web-assets"
import { IconBase, Toast } from "web-components"

export const FormAdvise = () => {
    const { t, } = useTranslation("home-public", { keyPrefix: "advise_form" })
    const [openSelectSolution, setOpenSelectSolution] = useState<boolean>(false);
    const [openSelectPosition, setOpenSelectPostion] = useState<boolean>(false);
    const [openSelectQTy, setOpenSelectQty] = useState<boolean>(false);
    const [selectedSolution, setSelectedSolution] = useState("");
    const [selectedPosition, setSelectedPosition] = useState("");
    const [selectedQty, setSelectedQty] = useState("");
    const [company, setCompany] = useState("");
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [errorName, setErrorName] = useState(false);
    const [errorPhoneEmail, setErrorPhoneOrEmail] = useState(false);

    const dataSolution = [
        {
            id: 1,
            label: t("solution_ores_Utimate")
        },
        {
            id: 2,
            label: t("solution_ores_Telesale")
        },
        {
            id: 3,
            label: t("solution_ores_Center")
        },
        {
            id: 4,
            label: t("solution_ores_POS")
        },

    ]
    const dataPosition = [
        {
            id: 1,
            label: t("CEO")
        },
        {
            id: 2,
            label: t("CMO")
        },
        {
            id: 3,
            label: t("manager")
        },
        {
            id: 4,
            label: t("employee")
        },
        {
            id: 5,
            label: t("other")
        },

    ]
    const dataQty = [
        {
            id: 1,
            label: t("<10")
        },
        {
            id: 2,
            label: t("10->50")
        },
        {
            id: 3,
            label: t("50->100")
        },
        {
            id: 4,
            label: t("100->500")
        },
        {
            id: 5,
            label: t(">500")
        },

    ]

    const validate = () => {
        let isCheck = true;
        if (!name || name === "") {
            setErrorName(true);
            isCheck = false;
        }
        if (!phone && !email) {
            setErrorPhoneOrEmail(true);
            isCheck = false;
        }
        return isCheck;
    }

    const onSubmit = async () => {
        if (!validate()) {
            return;
        }
        let param = {
            "firstname": name,
            "phone_number": phone,
            "email": email,
            "company": company,
            "position": selectedPosition,
            "address": address,
            "note": selectedSolution + ', ' + selectedQty,
            "source": ["web"]
        }
        showLoading()
        let res = await fetch(`${SALE_URL}/api/v1/leads/createV2`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(param),
        })
        hideLoading();
        if (res.status === 200) {
            Toast(t('register_success'), "success");
            setName("");
            setPhone("");
            setEmail("");
            setCompany("");
            setAddress("");
            setSelectedPosition("");
            setSelectedQty("");
            setSelectedSolution("");
            setErrorName(false);
            setErrorPhoneOrEmail(false);
        } else {
            Toast(t('register_fail'), "error")
        }

    }

    const renderDropdownSolution = () => {
        return (
            <div className=' flex-none w-full bg-white h-[160px] border drop-shadow-lg rounded-md'>
                <div className='flex flex-col h-full w-full rounded overflow-y-auto'>
                    {dataSolution.map(item => (
                        <button
                            key={Math.random()}
                            className="w-full p-2 hover:bg-gray-50 text-start"
                            onClick={() => {
                                setSelectedSolution(item.label);
                                setOpenSelectSolution(false);
                            }}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        );
    };
    const renderDropdownPosition = () => {
        return (
            <div className='flex-none w-full bg-white h-[160px] border drop-shadow-lg rounded-md'>
                <div className='flex flex-col h-full w-full rounded overflow-y-auto'>
                    {dataPosition.map(item => (
                        <button
                            key={item.id}
                            className="w-full p-2 hover:bg-gray-50 text-start"
                            onClick={() => {
                                setSelectedPosition(item.label);
                                setOpenSelectPostion(false);
                            }}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        );
    };
    const renderDropdownQty = () => {
        return (
            <div className='flex-none w-full bg-white h-[160px] border drop-shadow-lg rounded-md'>
                <div className='flex flex-col h-full w-full rounded overflow-y-auto'>
                    {dataQty.map(item => (
                        <button
                            key={Math.random()}
                            className="w-full p-2 hover:bg-gray-50 text-start"
                            onClick={() => {
                                setSelectedQty(item.label);
                                setOpenSelectQty(false);
                            }}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        );
    };
    return <div className="w-full p-4 md:p-[30px] space-y-3 md:space-y-5">
        <input className={classNames(" w-full caret-green-300 focus:border-green-300 outline-none md:p-3 p-[10px] text-md border rounded-md")}
            placeholder={t("enter_name") || ""}
            onChange={(e) => setName(e.target.value)}
            value={name}
        />
        {errorName &&
            <div className="px-2.5">
                <span className="text-red-300">{t("please_enter_name")}</span>
            </div>
        }
        <div className="w-full flex flex-row md:gap-x-5">
            <div className="w-1/2 md:w-[47%] lg:w-1/2 flex flex-col md:pr-0 pr-2.5">
                {/* <span className="font-medium text-md md:text-llg pb-2 md:pb-[10px]">{t("email")}</span> */}
                <input className={classNames(" caret-green-300 focus:border-green-300 outline-none p-[10px] md:p-3 text-md border rounded-md")}
                    placeholder={t("enter_email") || ""}
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                />
            </div>
            <div className="w-1/2 md:w-[47%] lg:w-1/2 flex flex-col md:pl-0 pl-2.5">
                {/* <span className="font-medium md:text-llg text-md pb-2 md:pb-[10px]">{t("phone")}</span> */}
                <input className={classNames("caret-green-300 focus:border-green-300  outline-none p-[10px] md:p-3 text-md  border rounded-md")}
                    placeholder={t("enter_phone") || ""}
                    onChange={(e) => setPhone(e.target.value)}
                    value={phone}
                />
            </div>
        </div>
        {errorPhoneEmail &&
            <div className="px-2.5">
                <span className="text-red-300">{t("please_enter_phone_or_email")}</span>
            </div>
        }
        <Dropdown
            overlay={() => renderDropdownSolution()}
            open={openSelectSolution}
            placement='bottomCenter'
            trigger={['click']}
            arrow={{ pointAtCenter: true }}
            onOpenChange={(value) => {
                setOpenSelectSolution(value);
            }}
        >
            <div className='flex flex-row w-full items-center justify-between space-x-1 border-gray-100'>
                <div className="flex flex-col w-full">
                    {/* <span className="font-medium text-md md:text-llg pb-2 md:pb-[10px]">{t("solution")}</span> */}
                    <div className="flex justify-between items-center caret-green-300 focus-within:border-green-300 border rounded-sm">
                        <input className={classNames(" w-full border-none  outline-none p-[10px] md:p-3 text-md ")}
                            placeholder={t("choose_solution") || ""}
                            value={selectedSolution}
                            readOnly
                        />
                        <IconBase className={"mr-2"} icon='arrowdown' size={16} color={Colors.gray[500]} />
                    </div>
                </div>
            </div>
        </Dropdown>

        <div className="flex flex-col">
            {/* <span className="font-medium text-md pb-2 md:text-llg  md:pb-[10px]">{t("company")}</span> */}
            <input className={classNames("focus:border-green-300 caret-green-300  outline-none p-[10px] md:p-3 text-md border rounded-md")}
                placeholder={t("enter_company") || ""}
                onChange={(e) => setCompany(e.target.value)}
                value={company}
            />
        </div>
        <div className="flex flex-col">
            {/* <span className="font-medium text-md pb-2 md:text-llg  md:pb-[10px]">{t("address_company")}</span> */}
            <input className={classNames("focus:border-green-300 caret-green-300  outline-none p-[10px]  md:p-3 text-md border rounded-md")}
                placeholder={t("enter_address_company") || ""}
                onChange={(e) => setAddress(e.target.value)}
                value={address}
            />
        </div>
        <div className="w-full flex flex-row space-x-5">
            <div className="w-1/2 flex flex-col">
                <Dropdown
                    overlay={() => renderDropdownPosition()}
                    open={openSelectPosition}
                    placement='bottomCenter'
                    trigger={['click']}
                    arrow={{ pointAtCenter: true }}
                    onOpenChange={(value) => {
                        setOpenSelectPostion(value);
                    }}
                >
                    <div className='flex flex-row w-full items-center justify-between space-x-1 border-gray-100'>
                        <div className="flex flex-col w-full">
                            {/* <span className="font-medium text-md pb-2 md:text-llg  md:pb-[10px]">{t("position_in_company")}</span> */}
                            <div className="flex justify-between items-center focus-within:border-green-300 border rounded-sm">
                                <input className={classNames(" caret-green-300 w-full border-none text-md  outline-none p-[10px] md:p-3 md:text-md ")}
                                    placeholder={t("choose_position") || ""}
                                    value={selectedPosition}
                                    readOnly
                                />
                                <IconBase className={"mr-2"} icon='arrowdown' size={16} color={Colors.gray[500]} />
                            </div>

                        </div>
                    </div>
                </Dropdown>
            </div>
            <div className="w-1/2 flex flex-col">
                <Dropdown
                    overlay={() => renderDropdownQty()}
                    open={openSelectQTy}
                    placement='bottomCenter'
                    trigger={['click']}
                    arrow={{ pointAtCenter: true }}
                    onOpenChange={(value) => {
                        setOpenSelectQty(value);
                    }}
                >
                    <div className='flex flex-row w-full items-center justify-between space-x-1 border-gray-100'>
                        <div className="flex flex-col w-full">
                            {/* <span className="font-medium text-md md:text-llg md:pb-[10px]  pb-2">{t("qantity_employee")}</span> */}
                            <div className="flex justify-between items-center caret-green-300 focus-within:border-green-300 border rounded-sm">
                                <input className={classNames(" w-full border-none  outline-none p-[10px] md:p-3 text-md ")}
                                    placeholder={t("choose_quantity") || ""}
                                    value={selectedQty}
                                    readOnly
                                />
                                <IconBase className={"mr-2"} icon='arrowdown' size={16} color={Colors.gray[500]} />
                            </div>

                        </div>
                    </div>
                </Dropdown>
            </div>
        </div>
        <div className=" py-6 md:py-10">
            <button onClick={onSubmit}
                className="  hover:bg-orange-300 bg-orange-400 text-llg  font-medium py-2 w-full rounded-sm text-white md:text-xl">{t("advise")}</button>
        </div>
    </div>
}