import { Dropdown } from "antd";
import { useManagementRFIDContext, useRollbackRFIDContext } from "core-modules";
import { RollbackRFIDStep } from "core/src/based/servers/params/rollback-rfid.param";
import { socketRFIDService } from "core/src/based/services/socket-rfid-service";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonAdd, ButtonBase, Toast } from "web-components";

export const RollbackFooterRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "rollback" });
    const { data, nextStep, clearData, rejectDarft, onScan, onStop } = useRollbackRFIDContext();
    const { setRollback, listDeviceRFID } = useManagementRFIDContext()


    const onClose = () => {
        setRollback(false)
        clearData()
    }

    const onNextStep = async () => {
        showLoading();
        let res = await nextStep()
        hideLoading();
        if (!res.status) {
            Toast(res?.message || "", "error");
            data.step = data.step! - 1;
        }
    }

    const onReject = () => {
        rejectDarft();
        setRollback(false)
        clearData()
    }

    const onReScan = () => {
        data.dataTags = [];
        data.step = RollbackRFIDStep.ADD;
        onScan();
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
            {!data.isScanning &&
                <ButtonBase
                    onClick={onClose}
                    label={t("close")!}
                    template="ActionBgNone"
                    size="xs"
                />
            }
            {data.step === RollbackRFIDStep.SUCCESS &&
                <ButtonBase label={t("done")!} iconLeft="complete" size="xs"
                    template="ActionBlue"
                />
            }

            {data.step !== RollbackRFIDStep.SUCCESS && data.dataTags.length > 0 && !data.isScanning &&
                <ButtonAdd template="ActionBlue" size="xs"
                    label={t("next")!}
                    onClick={onNext}
                    menus={[{
                        key: 0,
                        label: t("re_scan")!,
                        onClick: () => onReScan()
                    },
                    {
                        key: 1,
                        label: t("cancel")!,
                        onClick: () => onReject()
                    }
                    ]}
                />
            }

            {data.step !== RollbackRFIDStep.SUCCESS && data.dataTags.length == 0 && !data.isScanning &&
                <ButtonAdd template="ActionBlue" size="xs"
                    label={t("scan")!}
                    onClick={onHandleScan}
                    menus={[{
                        key: 0,
                        label: t("cancel")!,
                        onClick: () => onReject()
                    }]}
                />
            }

            {data.isScanning &&
                <ButtonBase
                    iconLeft="pause-outline"
                    template="ActionBlue"
                    size="xs"
                    label={t("pause")!}
                    onClick={onStop}
                />
            }
        </div>
    </div>
})