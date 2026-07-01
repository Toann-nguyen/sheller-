import { Modal } from "antd";
import classNames from "classnames";
import { IRole } from "core-model";
import { PosAPI, UserAPI, WarehouseAPI, setRoleHeader, setWarehouseIdHeader } from "core-server";
import { cacheService } from "core-service";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
import "../styles/selecrt-role-warehouse-working.css";
export const SelectRoleWarehouseWorking = observer(() => {
    const [t, i18n, ready] = useTranslation('common', { keyPrefix: "modal_select_warehouse_working" })
    const { sessionStore } = useCoreStores();
    const [isOpen, setOpen] = useState<boolean>(false)
    useEffect(() => {
        if (sessionStore.profile?.roles && sessionStore.profile?.roles.length > 0 && !sessionStore.role_working) {
            setOpen(true)
        } else if (sessionStore.role_working && sessionStore.role_working?.warehouse && sessionStore.role_working?.warehouse.length > 0 && !sessionStore.warehouse_working) {
            setOpen(true)
        } else {
            setOpen(false)
        }
    }, [sessionStore.profile?.roles, sessionStore.role_working, sessionStore.warehouse_working])

    useEffect(() => {
        if (sessionStore.role_working) {
            setRoleHeader(sessionStore.role_working.id)
        }
        if (sessionStore.warehouse_working)
            setWarehouseIdHeader(sessionStore.warehouse_working.id)
    }, [sessionStore.role_working, sessionStore.warehouse_working])


    useEffect(() => {
        if (sessionStore.warehouse_working?.id) {
            let param: any = {
                is_active: 1,
                is_get_all: 1
            }
            param.warehouse_id = sessionStore.warehouse_working.id;
            UserAPI.getUser(param).then((res) => {
                if (res.Status) {
                    cacheService.usersInWarehouse = res.Data.data;
                }
            })
        }
    }, [sessionStore.warehouse_working?.id])

    useEffect(() => {
        if (sessionStore.profile?.roles && sessionStore.profile?.roles.length > 0) {
            if (!sessionStore.role_working) {
                sessionStore.role_working = sessionStore.profile?.roles[0];
                setRoleHeader(sessionStore.role_working);
            }
            if (!sessionStore.warehouse_working && sessionStore.role_working.warehouse && sessionStore.role_working.warehouse?.length > 0) {
                sessionStore.warehouse_working = sessionStore.role_working.warehouse[0];
                setWarehouseIdHeader(sessionStore.warehouse_working.id)
            }
        }
    }, [sessionStore.profile?.roles])

    useEffect(() => {
        if (sessionStore.role_working?.pos && sessionStore.role_working.pos?.length > 0) {
            sessionStore.posAddress = sessionStore.role_working.pos[0];
            PosAPI.detailAddress(sessionStore.posAddress?.id).then((res) => {
                if (res.Status) {
                    sessionStore.posAddress = res.Data.data;
                }
            })
        }
    }, [sessionStore.role_working])

    return <div>
        <Modal className="selecrt-role-warehouse-working" open={isOpen} footer title={null} closable={false}>
            <div className="w-full h-full flex flex-col">
                {!sessionStore.role_working &&
                    <SelectRoleWorking />}

                {sessionStore.role_working && !sessionStore.warehouse_working &&
                    <SelectWarehouseWorking />
                }

                {/* {sessionStore.role_working && !sessionStore.posAddress &&
                    <SelectStoreWorking />
                } */}
            </div>
        </Modal>
    </div>
})

const SelectRoleWorking = observer(() => {
    const [t, i18n, ready] = useTranslation('common', { keyPrefix: "modal_select_role_working" })
    const { sessionStore } = useCoreStores();
    const [role, setRole] = useState<IRole>()
    useEffect(() => {
        if (sessionStore.profile?.roles && sessionStore.profile?.roles.length === 1) {
            sessionStore.role_working = sessionStore.profile?.roles[0];
            setRoleHeader(sessionStore.role_working);
        }
    }, [sessionStore.profile?.roles])

    const onDone = () => {
        sessionStore.role_working = role
        setRoleHeader(sessionStore.role_working);
    }

    return <div>
        <div className="px-3 py-2 w-full h-full flex justify-center">
            <span className="font-medium text-lg">{t("title")}</span>
        </div>
        <div className="border-t h-[200px] overflow-y-auto">
            {sessionStore.profile?.roles?.map((item, index) =>
                <button key={index}
                    onClick={() => { setRole(item) }}
                    className={classNames("border-b px-3 py-2 w-full flex hover:bg-gray-50", { "bg-gray-100": role === item })}>
                    <span>{item.name}</span>
                </button>
            )}
        </div>
        <div className="flex flex-row justify-between items-center px-3 py-2 border-t">
            <div />
            <ButtonBase
                onClick={onDone}
                label={t("confirm")!} template="ActionBlue" size="xs" />
        </div>
    </div>
})



const SelectWarehouseWorking = observer(() => {
    const [t, i18n, ready] = useTranslation('common', { keyPrefix: "modal_select_warehouse_working" });
    const { sessionStore } = useCoreStores();
    const [warehouse, setWarehouse] = useState<any>()
    useEffect(() => {
        if (sessionStore.role_working?.warehouse && sessionStore.role_working.warehouse?.length === 1) {
            sessionStore.warehouse_working = sessionStore.role_working.warehouse[0];
            WarehouseAPI.getDetailWarehouses(sessionStore.warehouse_working.id).then((res) => {
                if (res.Status) {
                    sessionStore.warehouse_working = res.Data.data;
                }
            })
            setWarehouseIdHeader(sessionStore.warehouse_working.id)
        }
    }, [sessionStore.role_working])

    const onDone = () => {
        sessionStore.warehouse_working = warehouse
        WarehouseAPI.getDetailWarehouses(sessionStore.warehouse_working.id).then((res) => {
            if (res.Status) {
                sessionStore.warehouse_working = res.Data.data;
            }
        })
        setWarehouseIdHeader(sessionStore.warehouse_working.id)
    }

    return <div>
        <div className="px-3 py-2 w-full h-full flex justify-center">
            <span className="font-medium text-lg">{t("title")}</span>
        </div>
        <div className="border-t h-[200px] overflow-y-auto">
            {sessionStore.role_working?.warehouse?.map((item, index) =>
                <button key={index}
                    onClick={() => { setWarehouse(item) }}
                    className={classNames("border-b px-3 py-2 w-full flex hover:bg-gray-50", { "bg-gray-100": warehouse === item })}>
                    <span>{item.name}</span>
                </button>
            )}
        </div>
        <div className="flex flex-row justify-between items-center px-3 py-2 border-t">
            <div />
            <ButtonBase onClick={onDone}
                label={t("confirm")!} template="ActionBlue" size="xs" />
        </div>
    </div>
})


const SelectStoreWorking = observer(() => {
    const [t, i18n, ready] = useTranslation('common', { keyPrefix: "modal_select_pos_working" });
    const { sessionStore } = useCoreStores();
    const [pos, setPos] = useState<any>()
    useEffect(() => {
        if (sessionStore.role_working?.pos && sessionStore.role_working.pos?.length === 1) {
            sessionStore.posAddress = sessionStore.role_working.pos[0];
            PosAPI.detailAddress(sessionStore.posAddress?.id).then((res) => {
                if (res.Status) {
                    sessionStore.posAddress = res.Data.data;
                }
            })
        }
    }, [sessionStore.role_working])

    const onDone = () => {
        sessionStore.posAddress = pos
        PosAPI.detailAddress(sessionStore.posAddress?.id).then((res) => {
            if (res.Status) {
                sessionStore.posAddress = res.Data.data;
            }
        })
    }

    return <div>
        <div className="px-3 py-2 w-full h-full flex justify-center">
            <span className="font-medium text-lg">{t("title")}</span>
        </div>
        <div className="border-t h-[200px] overflow-y-auto">
            {sessionStore.role_working?.pos?.map((item, index) =>
                <button key={index}
                    onClick={() => { setPos(item) }}
                    className={classNames("border-b px-3 py-2 w-full flex hover:bg-gray-50", { "bg-gray-100": pos === item })}>
                    <span>{item.name}</span>
                </button>
            )}
        </div>
        <div className="flex flex-row justify-between items-center px-3 py-2 border-t">
            <div />
            <ButtonBase onClick={onDone}
                label={t("confirm")!} template="ActionBlue" size="xs" />
        </div>
    </div>
})