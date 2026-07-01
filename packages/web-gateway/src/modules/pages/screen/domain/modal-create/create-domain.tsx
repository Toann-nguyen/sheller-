import { Dropdown } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDomainsContext } from "src/context/domain/manage-domain-context";
import { DomainAPI } from "src/server-api/api/domain.api";
import { IconBase, Toast } from "web-components";
import { useStores } from "web-gateway-store";
import "./style.css";



export const CreateDomainModal = observer(({ onCloseModal }) => {
    const [t,] = useTranslation("login")
    const { uiStore, sessionStore } = useStores();
    const [communication, setCommunication] = useState("1");
    const [domain, setDomain] = useState<string>("");
    const { data, onRefesh } = useDomainsContext();
    const items: any[] = [
        { key: "1", label: "Ores Cloud DNS" },
    ]


    const onSave = async () => {
        let param = {
            domain: domain,
            state_ssl: "3600",
            cloud: "test",
            company_id: sessionStore.profile!.company.id,
            // communication: communication
        };
        let res = await DomainAPI.createDomain(param);
        if (res.Status) {
            onRefesh()
            setDomain("")
            Toast(res.Message, "success")
            onCloseModal(false)
        } else {
            Toast(res.Message, "error")
        }
    }



    return <div className=" w-full ">
        <div className=" w-full flex justify-between px-6 py-5 border-b">
            <span className=" text-lxl font-medium">{t("create_domain")} </span>
            <button onClick={() => onCloseModal(false)}>
                <IconBase icon="close-outline" size={20} />
            </button>
        </div>
        <div className=" flex flex-col w-full px-6 py-4 border-b ">
            <span className="pb-2">{t("basic")}</span>
            <Dropdown
                key={communication}
                trigger={["click"]}
                menu={{
                    items,
                    selectable: true,
                    defaultSelectedKeys: [items[0].key],
                    onSelect: (selected) => {
                        setCommunication(selected.key);
                    },
                }}
                placement="bottomCenter" arrow >
                <button className=" px-3 py-2.5 border rounded-md w-full flex justify-between">
                    <span className="text-lmd font-medium pr-9">{communication ? items.filter(x => x.key == communication).map((item => item.label)) : [items[0].label]}</span>
                    <IconBase icon="arrowdown" size={"18px"} />
                </button>
            </Dropdown>

            <input className={classNames("mt-6 caret-green-300 focus:border-green-300  outline-none px-[10px] py-2 text-md  border rounded-md")}
                placeholder={t("enter_domain") || ""}
                value={domain}
                type="text"
                onChange={(e) => setDomain(e.target.value)}
            />
        </div>
        <div className=" flex  w-full px-6 py-5 justify-end space-x-3 ">
            <button onClick={() => onCloseModal(false)}
                className="whitespace-nowrap py-2 px-3  font-medium rounded hover:bg-gray-400 hover:text-white">{t("cancel")} </button>
            <button
                onClick={() => onSave()}
                className=" text-end  whitespace-nowrap py-2 px-3 bg-orange-400 text-white rounded hover:bg-orange-300 ">
                <IconBase icon="add-outline" size={"12px"} color={"currentColor"} />
                <span> {t("create_domain")}</span>
            </button>
        </div>
    </div>
})
