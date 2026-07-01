import { Dropdown, MenuProps, Modal } from "antd";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDomainsContext } from "src/context/domain/manage-domain-context";
import { DomainsModel } from "src/model/domain-model";
import { IconBase } from "web-components";
import { NoData } from "../../components/no-data";
import { ConfirmDomainModal } from "../../screen/domain/modal-confirm/confirm-domain";

export const ListDomainContainer = observer(() => {
    const [t, i18n, ready] = useTranslation("login");
    const [confirmModal, setConfirmModal] = useState(false);
    const { data, onRefesh } = useDomainsContext();

    return <div className=" lg:w-full overflow-x-auto mx-auto">
        <div className="max-lg:w-[800px] w-full">
            <div className=" py-6 w-full flex flex-row font-medium border-b">
                <span className=" w-1/4 "> {"Domain"}</span>
                <span className=" w-1/6 "> {t("status")}</span>
                <span className=" w-1/4 "> {t("basic")}</span>
                <span className=" w-1/6 "> {t("status_ssl")}</span>
                <span className=" w-1/5 "> {t("created_at")}</span>
                <span className=" w-[3%] " />
            </div>
            {data.length > 0 && data.map((item, index) => <ItemDomain item={item} key={index} setConfirmModal={setConfirmModal} />)}
            {data.length == 0 && <NoData />}

        </div>
        <Modal
            closable={false}
            open={confirmModal}
            footer={null}
            onCancel={() => {
                setConfirmModal(false);
            }}
            className='ant-confirm'
        >
            <ConfirmDomainModal onCloseModal={(value) => setConfirmModal(value)} />
        </Modal>
    </div>
})

interface IProps {
    item: DomainsModel;
    setConfirmModal: (value: boolean) => void;
}
const ItemDomain = ({ setConfirmModal, item }: IProps) => {
    const [t, i18n, ready] = useTranslation("login");

    const more: MenuProps['items'] = [
        {
            icon: <IconBase icon='profile-outline' size={"16px"} />,
            key: '1',
            label: t('service')
        },
        {
            icon: <IconBase icon='done-outline' size={"16px"} />,
            key: '2',
            label: t('accuracy'),
            onClick: () => {
                setConfirmModal(true)
            }
        },
        {
            icon: <IconBase icon='delete-outline' size={"16px"} />,
            key: '3',
            label: t('delete')
        },
    ];
    return <div className=" w-full flex flex-row font-medium border-b py-3">
        <span className=" w-1/4 "> {item.domain}</span>
        <span className=" w-1/6 flex items-center space-x-3">
            <div className={`w-[7px] h-[7px] rounded-full  ${item.status == 0 ? "bg-green-400" : "bg-orange-400"}`} />
            <span className=" max-md:hidden">{item.status == 0 ? "Đã xác thực" : "Chưa xác thực"} </span>
        </span>
        <span className=" w-1/4 "> {item.cloud}</span>
        <span className=" w-1/6 "> {item.state_ssl == 0 ? "Tắt" : "Bật"}</span>
        <span className=" w-1/5 "> {moment(item.created_at).format("DD/MM/YYYY")}</span>
        <button className=" w-[3%] " >
            <Dropdown
                trigger={["click"]}
                menu={{
                    items: more,
                }}
                placement="bottomRight"
            >
                <button onClick={(e) => e.preventDefault()}>
                    <IconBase icon="more" size={18} />
                </button>
            </Dropdown>
        </button>
    </div>
}

