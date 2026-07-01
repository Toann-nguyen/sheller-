import { Dropdown } from "antd";
import { useCreateRFIDContext, useManagementRFIDContext } from "core-modules";
import { ActionCheckRFIDType, ActionScanRFIDType, AddRFIDStep } from "core-server";
import { socketRFIDService } from "core/src/based/services/socket-rfid-service";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonAdd, ButtonBase, IconBase, Toast } from "web-components";

export const FooterAddRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "add" });
    const { data, nextStep, clearData, onScan, onStop, rejectDarft } = useCreateRFIDContext();
    const { setCreateOrUpdate, listDeviceRFID, onRefresh } = useManagementRFIDContext()

    const onNextStep = async () => {
        showLoading();
        let res = await nextStep();
        hideLoading();
        if (!res.status) {
            Toast(res?.message || "", "error");
            data.step = data.step! - 1;
        }
    }

    const onReject = () => {
        rejectDarft();
        setCreateOrUpdate(false)
        clearData()
    }

    const onClose = () => {
        setCreateOrUpdate(false)
        clearData()
    }

    const onReScan = () => {
        data.dataTags = [];
        data.step = AddRFIDStep.ADD;
        data.actionScan = ActionScanRFIDType.SCANNING;
        onScan();
    }

    const onPause = () => {
        data.actionScan = ActionScanRFIDType.PAUSE;
        onStop();
    }

    const onResume = () => {
        data.actionScan = ActionScanRFIDType.SCANNING;
        onScan();
    }

    const onScanned = () => {
        data.actionScan = ActionScanRFIDType.SCANNED;
        onStop();
    }

    const onCheck = () => {
        data.actionCheck = ActionCheckRFIDType.CHECK;

    }

    const onHandleScan = () => {
        if (!data.rfid_reader_id) {
            Toast(t("please_select_rfid_reader")!, "error");
            return;
        }
        if (!socketRFIDService.client?.connected) {
            Toast(t("rfid_not_connection")!, "error");
            return;
        }
        data.actionScan = ActionScanRFIDType.SCANNING;
        onScan();
    }

    const onNext = () => {
        if (data.step === 1 && data.dataTags.length === 0) {
            Toast(t("please_scan_rfid")!, "error");
            return;
        }
        if (data.step === 2 && data.dataTags.filter(x => !x.status).length === 0) {
            Toast(t("list_rfid_not_in_correct")!, "error");
            return;
        }
        onNextStep()
    }

    let rfidReaderDetail = listDeviceRFID?.find((item) => String(item.id) === data.rfid_reader_id)
    return <div className="h-[52px] space-x-2 px-3 border-y flex flex-row items-center justify-between flex-none font-medium border-b text-llg">
        <div className="text-lmd font-normal flex flex-row space-x-2 items-center">
            <span>{t("reader")}:</span>
            <Dropdown
                trigger={["click"]}
                menu={{
                    items: listDeviceRFID?.map((item, index) => {
                        return { key: item.id!, label: item.name }
                    }),
                    onClick: (e) => {
                        console.log('e', e)
                        data.rfid_reader_id = e.key;
                    }
                }}
            >
                <button className="bg-gray-50 p-3 py-1">
                    {data.rfid_reader_id ?
                        <div className="flex flex-col justify-start items-start">
                            <span className="font-medium">{rfidReaderDetail?.name}</span>
                            <span>{rfidReaderDetail?.warehouse?.name || rfidReaderDetail?.pose?.name}</span>
                        </div>
                        :
                        <span>{t('select_rfid_reader')}</span>
                    }

                </button>
            </Dropdown>
        </div>
        <div className="flex flex-row items-center space-x-2">
            {data.actionScan !== ActionScanRFIDType.SCANNING && data.actionScan !== ActionScanRFIDType.PAUSE &&
                <ButtonBase
                    onClick={onClose}
                    label={t("close")!}
                    template="ActionBgNone"
                    size="xs"
                />
            }
            {data.actionScan === ActionScanRFIDType.SCANNING &&
                <ButtonBase
                    onClick={onPause}
                    label={t("pause")!}
                    template="ActionBgNone"
                    size="xs"
                />
            }
            {data.actionScan === ActionScanRFIDType.PAUSE &&
                <ButtonBase
                    onClick={onResume}
                    label={t("resume")!}
                    template="ActionBgNone"
                    size="xs"
                />
            }
            {data.step === AddRFIDStep.SUCCESS &&
                <ButtonBase label={t("done")!}
                    iconLeft="complete" size="xs"
                    onClick={() => {
                        onClose()
                        onRefresh()
                    }}
                    template="ActionBlue"
                />
            }

            {data.step !== AddRFIDStep.SUCCESS && data.dataTags.length > 0 && data.actionScan === ActionScanRFIDType.SCANNED &&
                <ButtonAdd template="ActionBlue" size="xs"
                    label={t("next")!}
                    onClick={onNext}
                    iconLeft="arrowright"
                    menus={[{
                        key: 0,
                        label: t("re_scan")!,
                        onClick: () => onReScan(),
                        icon: <IconBase icon="reload1-outline" size={16} />
                    },
                    {
                        key: 1,
                        label: t("cancel")!,
                        onClick: () => onReject(),
                        icon: <IconBase icon="close-outline" size={16} />,
                    }
                    ]}
                />
            }
            {data.step !== AddRFIDStep.SUCCESS && data.dataTags.length === 0 && data.actionScan === ActionScanRFIDType.NEW &&
                <ButtonAdd template="ActionBlue" size="xs"
                    label={t("scan")!}
                    iconLeft="scanrfid-outline"
                    onClick={onHandleScan}
                    menus={[{
                        icon: <IconBase icon="close-outline" size={16} />,
                        key: 0,
                        label: t("cancel")!,
                        onClick: () => onReject()
                    }]}
                />
            }
            {(data.actionScan === ActionScanRFIDType.SCANNING || data.actionScan === ActionScanRFIDType.PAUSE) &&
                <ButtonAdd template="ActionBlue" size="xs"
                    label={t("scanned")!}
                    onClick={onScanned}
                    iconLeft="scanrfid-outline"
                    menus={[
                        // {
                        //     key: 2,
                        //     label: t("check")!,
                        //     onClick: () => onCheck(),
                        //     icon: <IconBase icon="done-outline" size={16} />
                        // },
                        {
                            key: 0,
                            label: t("re_scan")!,
                            onClick: () => onReScan(),
                            icon: <IconBase icon="reload1-outline" size={16} />
                        },
                        {
                            key: 1,
                            label: t("cancel")!,
                            onClick: () => onReject(),
                            icon: <IconBase icon="close-outline" size={16} />,
                        }
                    ]}
                />
            }
        </div>
    </div >
})