import { Dropdown } from "antd"
import classNames from "classnames"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"

export const FormAdviseInStep1 = () => {
    const [t,] = useTranslation("home-public", { keyPrefix: "advise_form" })
    const [openSelectSolution, setOpenSelectSolution] = useState<boolean>(false);
    const [openSelectPosition, setOpenSelectPostion] = useState<boolean>(false);
    const [openSelectQTy, setOpenSelectQty] = useState<boolean>(false);
    const [selectedSolution, setSelectedSolution] = useState("");
    const [selectedPosition, setSelectedPosition] = useState("");
    const [selectedQty, setSelectedQty] = useState("");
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
    const renderDropdownSolution = () => {
        return (
            <div className=' flex-none w-full bg-white h-[160px] border drop-shadow-lg rounded-md'>
                <div className='flex flex-col h-full w-full rounded overflow-y-auto'>
                    {dataSolution.map(item => (
                        <button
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
    return <div className=' w-full pt-8 md:pt-[50px] space-y-2.5 md:space-y-[30px]'>
        <input className={classNames("caret-green-300 w-full focus:border-green-300 outline-none md:p-3 p-[10px] md:text-md text-lxs border rounded-md")}
            placeholder={t("enter_name") || ""}
        // onChange={(e) => setCompanyCode(e.target.value)}
        // value={companyCode}
        />
        <div className="w-full flex flex-row space-x-2 md:space-x-5">

            <input className={classNames(" w-1/2 caret-green-300 focus:border-green-300 outline-none p-[10px] md:p-3 md:text-md text-lxs border rounded-md")}
                placeholder={t("enter_email") || ""}
            // onChange={(e) => setCompanyCode(e.target.value)}
            // value={companyCode}
            />
            <input className={classNames("w-1/2 caret-green-300 focus:border-green-300  outline-none p-[10px] md:p-3 md:text-md text-lxs  border rounded-md")}
                placeholder={t("enter_phone") || ""}
            // onChange={(e) => setCompanyCode(e.target.value)}
            // value={companyCode}
            />

        </div>
        <div className="w-full flex flex-row space-x-2 md:space-x-5">
            <input className={classNames("w-1/2 caret-green-300 focus:border-green-300 outline-none p-[10px] md:p-3 md:text-md text-lxs border rounded-md")}
                placeholder={t("enter_company") || ""}
            // onChange={(e) => setCompanyCode(e.target.value)}
            // value={companyCode}
            />
            <input className={classNames(" w-1/2 caret-green-300 focus:border-green-300  outline-none p-[10px] md:p-3 md:text-md text-lxs  border rounded-md")}
                placeholder={t("address_company") || ""}
            // onChange={(e) => setCompanyCode(e.target.value)}
            // value={companyCode}
            />
        </div>
        <div className="w-full flex flex-col space-y-2.5 md:flex-row md:space-x-5 md:space-y-0">
            <div className="md:w-1/2 w-full flex flex-col">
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
                            <div className="flex justify-between items-center caret-green-300 focus-within:border-green-300 border rounded-sm">
                                <input className={classNames(" w-full border-none  outline-none p-[10px] md:p-3 md:text-md text-lxs ")}
                                    placeholder={t("choose_solution") || ""}
                                    value={selectedSolution}
                                    readOnly
                                />
                                <IconBase className={"mr-2"} icon='arrowdown' size={16} color={Colors.gray[500]} />
                            </div>
                        </div>
                    </div>
                </Dropdown>
            </div>
            <div className=" md:w-1/2  flex flex-col">
                <div className="w-full flex flex-row space-x-2 md:space-x-5">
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
                                    <div className="flex justify-between items-center focus-within:border-green-300 border rounded-sm">
                                        <input className={classNames(" caret-green-300 w-full border-none md:text-md   outline-none p-[10px] md:p-3 md:md:text-md text-lxs ")}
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
                                    <div className="flex justify-between items-center caret-green-300 focus-within:border-green-300 border rounded-sm">
                                        <input className={classNames(" w-full border-none  outline-none p-[10px] md:p-3 md:text-md text-lxs ")}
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
            </div>
        </div>
        <div className="w-full flex md:justify-end pt-2.5">
            <button className="z-10 py-[10px] lg:py-[14px] text-lxs  w-full md:w-1/2 bg-orange-400 text-white md:text-xl rounded-sm  hover:bg-orange-300 duration-100">{t("register")}</button>
        </div>
        <img src="/images/contract-outline-s2.png" className="  absolute bottom-0 left-0" />
    </div>
}