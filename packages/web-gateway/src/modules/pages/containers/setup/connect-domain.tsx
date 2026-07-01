import classNames from "classnames"
import { observer } from "mobx-react"
import { useReducer, useState } from "react"
import { Collapse } from "react-collapse"
import { useTranslation } from "react-i18next"
import { useListSetupContext } from "src/context/pages-setup/list-setup-context"
import { SetupAPI } from "src/server-api/api/setup.api"
import { Colors } from "web-assets"
import { IconBase, Toast } from "web-components"
import { ICheckOrder, useStores } from "web-gateway-store"
import './style.css'
export const ConnectDomainSetup = observer(() => {
    const [t,] = useTranslation("login");
    const [active2, setActive2] = useState(false);
    const { data } = useListSetupContext()
    const [res, setRes] = useState<any>();
    const [checking, setChecking] = useState<boolean>(false);
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const { sessionStore } = useStores();
    const onSave = async () => {
        handleClick()
        let param = {
            domain: data.domain
        }
        await SetupAPI.checkDomain(param).then(res => {
            setTimeout(() => {
                setRes(res);
            }, 2000)

        })


    }
    const handleClick = () => {
        setChecking(true);
        setTimeout(() => {
            setChecking(false);
        }, 3000);
    };
    const onChangeValue = (e) => {
        data.domain = e.target.value
        forceUpdate()
    }



    const onConfirm = async () => {
        let param = {
            domain: data.domain,
            state_ssl: "3600",
            cloud: "test",
            company_id: sessionStore.profile?.company.id,
            order_id: sessionStore.order_success.id

        }
        await SetupAPI.confirmDomain(param).then(res => {
            if (res.Status) {
                sessionStore.check_order = ICheckOrder.DOMAIN_SUCCESS;
                sessionStore.domain_name = res.Data.data.domain;
                sessionStore.getListsCompany();
                forceUpdate();
                Toast(res.Message, "success");
            } else {
                Toast(res.Message, "error");
            }
        })
    }


    return <div className={classNames("  w-full border rounded-md px-1.5 py-3  md:py-5 md:px-3",
        { "border-[#058C52]": active2 },
        { "border-gray-300": sessionStore.check_order >= ICheckOrder.ORDER_SUCCESS }
    )} >
        <button onClick={() => setActive2(!active2)} className=" w-full flex justify-between items-center">
            <div className=" space-x-2 flex">
                {sessionStore.check_order >= ICheckOrder.DOMAIN_SUCCESS ?
                    <IconBase icon="done-outline" color={Colors.green[400]} size={20} /> :
                    <IconBase icon="dot-outline" color={Colors.green[400]} size={20} />}
                <span className={classNames("md:text-llg",
                    { " line-through text-gray-500": sessionStore.check_order >= ICheckOrder.DOMAIN_SUCCESS }
                )} >{t("connect_domain")}</span>
            </div>
            {/* {sessionStore.check_order >= ICheckOrder.ORDER_SUCCESS ?
                <IconBase
                    className={" w-[16px] md:w-[24px]"}
                    icon={`arrowright`} color={Colors.gray[500]} /> : */}
            <IconBase
                className={" w-[16px] md:w-[24px]"}
                icon={active2 ? "arrowdown" : `arrowright`}
                color={Colors.gray[500]} />
            {/* } */}
        </button>
        <Collapse isOpened={active2}>
            <div className=" md:ml-7">
                <div className=" max-md:ml-5 py-5 flex space-x-3 sm:items-center flex-col sm:flex-row ">
                    <div>
                        <span>{t(" https:// ")} </span>
                        <input placeholder={t("enter_dm")!}
                            className=" w-[120px] md:w-[150px] border-b outline-none px-1"
                            value={sessionStore.domain_name ? sessionStore.domain_name : data.domain}
                            disabled={sessionStore.domain_name ? true : false}
                            onChange={(e) => onChangeValue(e)}
                        />
                        <span >{t(".ores.vn")} </span>
                    </div>

                    {!sessionStore.domain_name && data.domain && <button
                        onClick={() => { onSave() }}
                        className={classNames(" self-start whitespace-nowrap px-3 py-1 text-white bg-green-400  hover:bg-green-300",
                            { " bg-orange-400 hover:bg-orange-300 rounded-full ": checking },
                            { "bg-green-400 hover:bg-green-300 rounded-sm": res && res.Status == false }
                        )} >
                        {!checking ? <>{t("check")}</> :
                            <span className=" space-x-1">
                                <IconBase icon="settings-outline" className={"pl-1 rotate-icon transition-transform duration-1000"} color={Colors.white} size={20} />
                                <span>{t("checking")} </span>
                            </span>}
                    </button>}
                </div>

                {res && res.Status == true && <div className=" pb-3 flex items-center gap-x-1">
                    <IconBase icon={"complete"} color={Colors.green[400]} size={20} />
                    <span className=" text-green-400">{t("cheers")}</span>
                    {!sessionStore.domain_name &&
                        <button onClick={() => { onConfirm() }}
                            className=" whitespace-nowrap px-3 py-1 text-white bg-green-400 rounded-full hover:bg-green-300">{t("confirm")} </button>}
                </div>}

                {res && res.Status === false && <div className=" pb-3 flex items-center gap-x-1">
                    <IconBase icon={"close-outline"} color={Colors.red[400]} size={20} />
                    <span className=" text-red-400">{t("domain_used")}</span>
                </div>}
                <div className=" w-full px-5 py-4 bg-gray-50 flex flex-col space-y-4">
                    <span className="text-llg">{t("use_domain")}</span>
                    <span>{t("desc_domain")}</span>
                    <div className=" w-full flex flex-col">
                        <div className=" flex w-full max-md:justify-between">
                            <span className=" md:w-1/5 ">{"Hostname"}</span>
                            <span className=" md:w-1/5">{"Value"}</span>
                            <span className=" md:w-1/5">{"TTL"}</span>
                        </div>
                        <div className=" flex w-full max-md:justify-between">
                            <span className=" md:w-1/5">{"crm.doanh nghiệp của bạn.vn"}</span>
                            <span className=" md:w-1/5">{"ows.ores.vn"}</span>
                            <span className=" md:w-1/5">{"3600"}</span>
                        </div>
                    </div>
                </div>
            </div>
        </Collapse>
    </div>

})