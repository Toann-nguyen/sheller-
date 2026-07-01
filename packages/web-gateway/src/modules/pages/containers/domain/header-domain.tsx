import { Dropdown, Modal } from "antd";
import debounce from 'debounce';
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDomainsContext } from "src/context/domain/manage-domain-context";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { CreateDomainModal } from "../../screen/domain/modal-create/create-domain";

export const HeaderDomainContainer = observer(() => {
    const [t, i18n, ready] = useTranslation("login");
    const [status, setStatus] = useState<any>();
    const [statusSSL, setStatusSSL] = useState<any>();
    const [closeModal, setCloseModal] = useState(false);
    const [search, setSearch] = useState<string>("");
    const { onRefesh, listDomain } = useDomainsContext();

    const items: any[] = [
        { key: 0, label: t("confirmed") },
        { key: 1, label: t("not_confirm") },
    ]
    const items_ssl: any[] = [
        { key: 0, label: t("off") },
        { key: 1, label: t("on") },
    ]



    return <div className=" w-full flex md:flex-row md:space-y-0 space-x-3 md:justify-between">
        <div className=" w-full flex flex-col max-lg:space-y-3 lg:space-x-3  lg:flex-row">
            <div className="  h-[36px] border rounded flex items-center p-1 w-full lg:w-1/3">
                <IconBase icon="search-outline" color={Colors.gray[300]} />
                <input
                    onChange={debounce((value) => {
                        listDomain(value.target.value);
                    }, 500)}
                    type="text"
                    placeholder="Search" className=" w-full outline-none" />
            </div>
            <Dropdown
                key={status}
                trigger={["click"]}
                menu={{
                    items,
                    selectable: true,
                    defaultSelectedKeys: [items[0].key],
                    onSelect: (selected) => {
                        setStatus(selected.key);
                    },
                }}
                placement="bottomCenter" arrow >
                <button className="max-lg:hidden px-3 border rounded">
                    <span className="text-lmd font-medium pr-9">{status ? items.filter(x => x.key == status).map((item => item.label)) : <span>{t("status")}</span>}</span>
                    <IconBase icon="arrowdown" size={"18px"} />
                </button>
            </Dropdown>
            <Dropdown
                key={statusSSL}
                trigger={["click"]}
                menu={{
                    items: items_ssl,
                    selectable: true,
                    defaultSelectedKeys: [items_ssl[0].key],
                    onSelect: (selected) => {
                        setStatusSSL(selected.key);
                    },
                }}
                placement="bottomCenter" arrow >
                <button className="max-lg:hidden  px-3 border rounded">
                    <span className="text-lmd font-medium pr-9">{statusSSL ? items_ssl.filter(x => x.key == statusSSL).map((item => item.label)) : <span>{t("status_ssl")}</span>}</span>
                    <IconBase icon="arrowdown" size={"18px"} />
                </button>
            </Dropdown>
        </div>
        <button
            onClick={() => setCloseModal(true)}
            className="  whitespace-nowrap py-2 px-3 bg-orange-400 text-white rounded hover:bg-orange-300 lg:text-end ">
            <IconBase icon="add-outline" size={"12px"} color={"currentColor"} />
            <span> {t("create_domain")}</span>
        </button>
        <Modal
            closable={false}
            open={closeModal}
            footer={null}
            onCancel={() => {
                setCloseModal(false);
            }}
            className='ant-domain'
        >
            <CreateDomainModal onCloseModal={(value) => setCloseModal(value)} />
        </Modal>
    </div>

})