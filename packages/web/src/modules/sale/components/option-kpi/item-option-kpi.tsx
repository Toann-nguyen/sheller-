import { Dropdown } from "antd";
import { OptionKPIModel, TypeOptionKPI } from "core-model";
import { ListOptionKPIsContextType } from "core-modules";
import { KPI_API } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ModalConfirm } from "src/based/containers/modal-confirm/modal-confirm";
import { hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";

interface IProps {
    item: OptionKPIModel;
    context?: any;
}

export const ItemOptionKPI = observer(({ item, context }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "option_kpi" });
    const { setCreate, setItemUpdate } = useContext(context) as ListOptionKPIsContextType;
    const modalConfirmRef = useRef<any>(null);

    const onUpdateStatus = async () => {
        showLoading();
        let res = await KPI_API.updateStatusKPI(item.id, { status: item.status === 1 ? 0 : 1 })
        hideLoading();
        if (res.Status) {
            item.status = item.status === 1 ? 0 : 1;
        } else {
            Toast(res.Message, "error");
        }
    }

    let menuAction = [
        {
            key: "0",
            label: t("update"),
            onClick: () => {
                setItemUpdate(item)
                setCreate(true)
            }
        },
        {
            key: "1",
            label: t("stop_kpi"),
            onClick: () => { modalConfirmRef.current.open() }
        },
        {
            key: "2",
            label: t("active_kpi"),
            onClick: () => { modalConfirmRef.current.open() }
        },
    ]

    if (item.status === 1) {
        menuAction = menuAction.filter(item => item.key !== "2")
    }
    if (item.status === 0) {
        menuAction = menuAction.filter(item => item.key !== "1")
    }
    return <div className="relative flex flex-row w-full p-3 space-x-3 border-b hover:shadow-md">
        <div className="flex flex-col space-y-1 w-1/2">
            <span className="font-medium">{item.name}</span>
            <div className="flex flex-row space-x-2">
                <IconBase icon="profile-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{t("created_by")}: {item?.created_by_name}</span>
            </div>
            <div className="flex flex-row space-x-2">
                <IconBase icon="clock-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{t("created_at")}: {moment(item?.created_at).format('DD/MM/YYYY')}</span>
            </div>
        </div>
        <div className="flex flex-col justify-center items-center w-1/4">
            <span className="font-medium h-5">{item.type === TypeOptionKPI.PERSONAL ? t("kpi_personal") : t("kpi_group")}</span>

        </div>
        <div className="flex flex-col justify-center items-center w-1/4">
            {item?.status === 1 &&
                <div className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full">
                    <span className="text-lmd font-medium">{t("active")}</span>
                </div>
            }
            {item?.status === 0 &&
                <div className="px-3 py-1 bg-red-50 text-red-400 rounded-full">
                    <span className="text-lmd font-medium">{t("inactive")}</span>
                </div>
            }
            <Dropdown
                trigger={["click"]}
                menu={{
                    items: menuAction
                }}
            >
                <button className="absolute right-3 top-3">
                    <IconBase icon="more-2" size={16} color={"currentColor"} />
                </button>
            </Dropdown>
        </div>
        <ModalConfirm ref={modalConfirmRef}
            label={item.status === 1 ? t("confirm_stop_kpi")! : t("confirm_active_kpi")!}
            onCancel={() => { }}
            onConfirm={() => { onUpdateStatus() }}
        />
    </div >
})