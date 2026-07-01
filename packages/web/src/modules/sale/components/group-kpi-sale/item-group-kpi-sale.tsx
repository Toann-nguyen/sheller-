import { Dropdown, Modal } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, getColorFromId } from "core-common";
import { AllocateKPIModel, GroupKPISaleModel } from "core-model";
import { GroupKPISalesContext, GroupKPISalesContextType } from "core-modules";
import { KPI_API, UserAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { CheckBox, CollapseExtend, IconBase, Toast } from "web-components";
import { ModalUpdateKPIGroup } from "../../containers/group-kpi-sale/modal-update-kpi-group/modal-update-kpi-group";
const { confirm } = Modal;
interface IProps {
    item: GroupKPISaleModel;
    context?: any;
}

export const ItemGroupKPISale = observer(({ item, context }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "group_sale" });
    const { setUserSelected, userSelected, dataUsers, setCreate, setItemUpdate, onRefresh } = useContext(context) as GroupKPISalesContextType;
    const [users, setUsers] = useState<AllocateKPIModel[]>([]);
    const [open, setOpen] = useState<boolean>(true);
    const [checked, setChecked] = useState<boolean>(false);
    const updateKPIGroupRef = useRef<any>(null);

    const onCloseGroup = async () => {
        confirm({
            title: t("confirm"),
            content: t('your_confirm_close_group'),
            async onOk() {
                showLoading()
                let res = await KPI_API.closeGroupKPI(item.id);
                hideLoading();
                if (res.Status) {
                    Toast(t("close_group_success"), "success");
                    onRefresh();
                } else {
                    Toast(res.Message || '', "error");
                }
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    useEffect(() => {
        if (item?.id)
            setUsers(dataUsers.filter(x => x.group_kpi?.group_kpi_id === item?.id));
        else {
            setUsers(dataUsers.filter(x => !x.group_kpi || x.group_kpi?.group_kpi_id === null));
        }
    }, [dataUsers, item])

    const onCheckGroup = (value) => {
        if (!value) {
            setUserSelected(userSelected.filter(x => x.group_kpi?.group_kpi_id !== item?.id));
            setChecked(false);
        } else {
            let temp: any = []
            users.forEach(element => {
                if (!userSelected.find(x => x.id === element.id)) {
                    temp.push(element);
                }
            });
            setUserSelected([...userSelected, ...temp]);
            setChecked(true);
        }
    }

    useEffect(() => {
        let selectUser = userSelected.filter(x => x.group_kpi?.group_kpi_id === item?.id);
        if (selectUser.length === users.length && users.length > 0)
            setChecked(true);
        else {
            setChecked(false);
        }
    }, [userSelected, users])

    return <div className="flex flex-col w-full ">
        <div className="h-11 bg-gray-50 sticky top-0 z-10 items-center justify-between flex-row flex p-3 space-x-1">
            <CheckBox size='xs'
                checked={checked}
                primary
                onChange={onCheckGroup}
            />
            <Dropdown trigger={["click"]}
                menu={{
                    items: [{
                        key: "0",
                        label: t("update_kpi_group"),
                        disabled: item.id === undefined,
                        onClick: () => {
                            updateKPIGroupRef.current?.open();
                        }
                    },
                    {
                        key: "1",
                        label: t("update_group"),
                        onClick: () => {
                            setItemUpdate(item);
                            setCreate(true);
                        },
                        disabled: item.id === undefined
                    },
                    {
                        key: "2",
                        label: t("close_group"),
                        onClick: () => {
                            onCloseGroup()
                        },
                        disabled: item.id === undefined
                    }]
                }}
            >
                <button>
                    <IconBase icon="settings-outline" size={16} color={Colors.gray[500]} />
                </button>
            </Dropdown>
            <span className="font-medium w-1/2">{item.name} ({users.length})</span>
            <div className="w-1/2 flex flex-row items-center justify-between">
                <div className="w-2/5">
                    {item.id &&
                        <span>{currencyFormat(item.revenue)}/{currencyFormat(item.target_mark)} {CURRENCY_MONEY.VND}</span>
                    }
                </div>
                <div className="w-2/5 flex flex-row justify-center">
                    <span>{item.kpi_sale?.name}</span>
                </div>
                <button
                    onClick={() => setOpen(!open)}
                >
                    <IconBase icon={open ? "arrowup" : "arrowdown"} size={16} />
                </button>
            </div>
        </div>
        <CollapseExtend isOpen={open}>
            {users.map((obj, index) =>
                <ItemChild item={obj} key={index} group={item}
                    checked={!!userSelected.find(x => x.id === obj.id)}
                    onChangeSelected={() => {
                        if (userSelected.find(x => x.id === obj.id)) {
                            setUserSelected([...userSelected.filter(x => x.id !== obj.id)])
                        } else {
                            setUserSelected([...userSelected, obj]);
                        }
                    }}
                />
            )}
            {users.length === 0 &&
                <div className="w-full h-40 flex justify-center items-center">
                    <span className="text-gray-500">{t("user_empty")}</span>
                </div>
            }
        </CollapseExtend>
        <ModalUpdateKPIGroup ref={updateKPIGroupRef} group={item} />
    </div>
})

interface IChildProps {
    item: AllocateKPIModel;
    checked?: boolean;
    onChangeSelected: () => void;
    group: GroupKPISaleModel;
}

const ItemChild = observer(({ item, group, checked, onChangeSelected }: IChildProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "allocate" });
    const [t2] = useTranslation("kpi", { keyPrefix: "group_sale" });
    const { onRefreshUser, onRefresh } = useContext(GroupKPISalesContext) as GroupKPISalesContextType;
    const onSetLeader = async () => {
        showLoading()
        let res = await KPI_API.updateLeaderGroup(group.id, {
            user_id: item.id,
            action: "add" // add, remove
        });
        hideLoading();
        if (res.Status) {
            onRefresh();
            Toast(t2("set_leader_success"), "success");
        } else {
            Toast(res.Message || '', "error");
        }
    }
    const onKickOut = async () => {
        showLoading();
        let res = await KPI_API.leaveMultiUserGroup({
            user_ids: [item.id],
        });
        hideLoading();
        if (res.Status) {
            onRefreshUser();
            Toast(t2("kick_out_success"), "success");
        } else {
            Toast(res.Message || '', "error");
        }
    }

    const onBlockAccount = async () => {
        if (item.is_active == 1) {
            item.is_active = 0;
        } else {
            item.is_active = 1;
        }
        showLoading()
        let res = await UserAPI.updateDetailUser(item.id, item)
        hideLoading()
        if (res.Status) {
            if (item.is_active === 0) {
                onRefreshUser();
                Toast(t2("block_account_success"), "success");
            }
            else {
                onRefreshUser();
                Toast(t2("unblock_account_success"), "success");
            }

        } else {
            Toast(res.Message || '', "error");
        }
    }


    return <div className="relative flex flex-row w-full p-3 space-x-3 border-b hover:shadow-lg">
        <CheckBox size='xs'
            checked={!!checked}
            primary
            onChange={onChangeSelected}
        />
        <div className={"w-[60px] h-[60px] justify-center items-center flex rounded-full text-white font-medium text-[36px] flex-none"}
            style={{ backgroundColor: getColorFromId(item.id!) }}
        >
            <span>{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
        </div>
        <div className="flex flex-col space-y-1 w-1/2">
            <span className="font-medium">{item.fullname} ({item.username}) - {item.position}</span>
            <div className="flex flex-row space-x-2">
                <IconBase icon="clock-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{t("join_date")}: {moment(item.join_date).isValid() ? moment(item.join_date).format('DD/MM/YYYY') : item.join_date}</span>
            </div>
            <div className="flex flex-row space-x-2">
                <IconBase icon="clock-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{t("official_day")}: {moment(item.official_date).isValid() ? moment(item.official_date).format('DD/MM/YYYY') : item.official_date}</span>
            </div>
            <div className="flex flex-row space-x-2">
                <IconBase icon="id-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{t("staff_code")}: {item.id}</span>
            </div>
        </div>
        <div className="flex flex-col space-y-1 w-1/4">
            <span className="font-medium h-5">{" "}</span>
            <div className="flex flex-row space-x-2">
                <IconBase icon="target-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{t("revenue_target")}: {item.kpi?.revenue_target} {CURRENCY_MONEY.VND}</span>
            </div>
            <div className="flex flex-row space-x-2">
                <IconBase icon="level-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{item.level?.level_name}</span>
            </div>
            <div className="flex flex-row space-x-2">
                <IconBase icon="KPI-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{item.kpi?.name}</span>
            </div>
        </div>
        <div className="flex flex-col justify-center items-center w-1/4">
            {item.is_active === 1 &&
                <div className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full">
                    <span className="text-lmd font-medium">{t("active")}</span>
                </div>
            }
            {item.is_active === 0 &&
                <div className="px-3 py-1 bg-red-50 text-red-400 rounded-full">
                    <span className="text-lmd font-medium">{t("inactive")}</span>
                </div>
            }
            <Dropdown
                trigger={["click"]}
                menu={{
                    items: [
                        {
                            key: "0",
                            label: t("set_owner"),
                            onClick: () => {
                                onSetLeader()
                            },
                            disabled: group.id === undefined
                        },
                        {
                            key: "1",
                            label: t("kick_out"),
                            onClick: () => {
                                onKickOut()
                            },
                            disabled: group.id === undefined
                        },
                        {
                            key: "2",
                            label: item.is_active === 1 ? t("block_account") : t("unblock_account"),
                            onClick: () => {
                                onBlockAccount()
                            }
                        },
                    ]
                }}
            >
                <button className="absolute right-3 top-3">
                    <IconBase icon="more-2" size={16} color={"currentColor"} />
                </button>
            </Dropdown>
        </div>
    </div >
})