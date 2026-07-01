import { Modal } from "antd";
import { AllocationRFIDContextProvider, CreateRFIDContextProvider, ManagerDeviceRFIDProvider, RollbackRFIDContextProvider, useManagementRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, ButtonBase, CollapseExtend } from "web-components";
import { AddRFIDContainer } from "../add-rfid/add-rfid-container";
import { AllocationRFIDContainer } from "../allocation-rfid/allocation-rfid-container";
import { ManageDeviceRFID } from "../manage-device-rfid/manage-device-rfid-container";
import { RollbackRFIDContainer } from "../rollback-rfid/rollback-rfid-container";
import { HistoryAddTagRFID } from "./history-add-tag-rfid";
import "./history-add-tag/modal-history-add-tag.css";
import { HistoryAllocationTagRFID } from "./history-allocation-tag-rfid";
import "./history-allocation-tag/modal-history-allocation-tag.css";
import { HistoryRevokeTagRFID } from "./history-revoke-tag-rfid";

export const HeaderTagRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "list" });
    const { isCreateOrUpdate, setCreateOrUpdate, isAllocation, setAllocation, isRollback, setRollback } = useManagementRFIDContext()
    const [isHistoryAllocation, setHistoryAllocation] = useState<boolean>(false)
    const [isHistoryAddTag, setHistoryAddTag] = useState<boolean>(false)
    const [isHistoryRevoke, setHistoryRevoke] = useState<boolean>(false)
    const [isManageDevice, setManageDevice] = useState<boolean>(false)
    return <div>
        {!isCreateOrUpdate && !isAllocation && !isRollback &&
            <div className="px-3 h-12 w-full flex flex-row items-center justify-between border-b">
                <span className="text-llg font-medium text-gray-900">{t("name")}</span>
                <div className="flex flex-row items-center space-x-3">
                    <ButtonBase iconLeft="add-outline"
                        onClick={() => { setCreateOrUpdate(true) }}
                        label={t("add_new")!} size="xs"
                        template="ActionBlueOutline" />
                    <ButtonAdd
                        iconLeft="contactstore"
                        template="ActionBlue"
                        label={t("allocate")!}
                        onClick={() => { setAllocation(true) }}
                        menus={[
                            // {
                            //     label: t("rollback")!,
                            //     key: 1,
                            //     onClick: () => setRollback(true)
                            // },
                            {
                                label: t("history_add")!,
                                key: 2,
                                onClick: () => setHistoryAddTag(true)
                            },
                            {
                                label: t("history_allocation")!,
                                key: 3,
                                onClick: () => setHistoryAllocation(true)
                            },
                            // {
                            //     label: t("history_revoke")!,
                            //     key: 4,
                            //     onClick: () => setHistoryRevoke(true)
                            // },
                            {
                                label: t("device_rfid")!,
                                key: 5,
                                onClick: () => setManageDevice(true)
                            },
                        ]}
                    />
                </div>
            </div>
        }
        <CreateRFIDContextProvider>
            <CollapseExtend isOpen={!!isCreateOrUpdate}>
                <AddRFIDContainer />
            </CollapseExtend>
        </CreateRFIDContextProvider>
        <AllocationRFIDContextProvider>
            <CollapseExtend isOpen={!!isAllocation}>
                <AllocationRFIDContainer />
            </CollapseExtend>
        </AllocationRFIDContextProvider>

        <RollbackRFIDContextProvider>
            <CollapseExtend isOpen={!!isRollback}>
                <RollbackRFIDContainer />
            </CollapseExtend>
        </RollbackRFIDContextProvider>
        {isHistoryAllocation &&
            <Modal open={isHistoryAllocation}
                footer={null}
                closeIcon={null}
                closable={false}
                className="modal-history-allocation-tag"
            >
                <HistoryAllocationTagRFID close={() => setHistoryAllocation(false)} />
            </Modal>
        }
        {isHistoryAddTag &&
            <Modal open={isHistoryAddTag}
                footer={null}
                closeIcon={null}
                closable={false}
                className="modal-history-add-tag"
            >
                <HistoryAddTagRFID close={() => setHistoryAddTag(false)} />
            </Modal>
        }
        {isHistoryRevoke &&
            <Modal open={isHistoryRevoke}
                footer={null}
                closeIcon={null}
                closable={false}
                className="modal-history-add-tag"
            >
                <HistoryRevokeTagRFID close={() => setHistoryRevoke(false)} />
            </Modal>
        }
        {isManageDevice &&
            <Modal open={isManageDevice}
                footer={null}
                closeIcon={false}
                closable={false}
                className="modal-history-add-tag"
            >
                <ManagerDeviceRFIDProvider>
                    <ManageDeviceRFID close={() => setManageDevice(false)} />
                </ManagerDeviceRFIDProvider>
            </Modal>
        }
    </div>
})