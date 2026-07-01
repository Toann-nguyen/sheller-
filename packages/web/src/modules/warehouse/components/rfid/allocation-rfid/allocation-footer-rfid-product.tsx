import { Dropdown, Modal, Spin } from "antd";
import { useAllocationRFIDContext, useManagementRFIDContext } from "core-modules";
import { ActionCheckRFIDType, ActionScanRFIDType } from "core-server";
import { AllocationRFIDStep } from "core/src/based/servers/params/allocation-rfid.param";
import { socketRFIDService } from "core/src/based/services/socket-rfid-service";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonAdd, ButtonBase, IconBase, Toast } from "web-components";

export const AllocationFooterRFIDProduct = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    const { data, nextStep, clearData, rejectDarft, onScan, onStop, onCheckRFID } = useAllocationRFIDContext();
    const { setAllocation, listDeviceRFID, onRefresh, } = useManagementRFIDContext()
    const [showMessage, setShowMessage] = useState<boolean>(false)
    const onClose = () => {
        setAllocation(false)
        clearData()
    }

    const onReject = () => {
        rejectDarft();
        setAllocation(false)
        clearData()
    }

    const onReScan = () => {
        data.dataTags = [];
        data.step = AllocationRFIDStep.ADD;
        data.actionCheck = ActionCheckRFIDType.CHECK;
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

    const onCheck = async () => {
        await onCheckRFID();
        data.actionCheck = ActionCheckRFIDType.CHECKED;
    }

    const onNextAddProduct = () => {
        data.actionCheck = ActionCheckRFIDType.NEXT;
    }

    const onNext = async () => {
        if (data.step === 1 && !onValidateStep1())
            return;
        showLoading();
        let res = await nextStep()
        hideLoading();
        if (!res.status) {
            Toast(res?.message || "", "error");
            data.step = data.step! - 1;
        }
    }

    const onHandleScan = () => {
        data.isChecked = true;
        if (!data.product) {
            Toast(t("please_select_product")!, "error");
            return;
        }
        if (!data.product?.quantity || data.product?.quantity === 0) {
            Toast(t("please_enter_quantity")!, "error");
            return;
        }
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

    const onValidateStep1 = () => {
        if (!data.tag_recipient) {
            Toast(t("please_select_export_tag")!, "error");
            return false;
        }
        if (!data.tag_receiver) {
            Toast(t("please_select_tag_recipient")!, "error");
            return false;
        }

        return true;
    }

    useEffect(() => {
        if (data.actionCheck === ActionCheckRFIDType.CHECKED) {
            let checkError = data.dataTags.some(x => x.status !== 1);
            if (checkError) {
                setShowMessage(true)
                onScanned();
            }

        }
    }, [data.actionCheck, data.dataTags])

    let rfidReaderDetail = listDeviceRFID?.find((item) => String(item.id) === data.rfid_reader_id)

    let checked = data.dataTags.some(x => !!x.status);
    let isError = data.dataTags.some(x => x.status !== 1);

    return <>
        <Modal
            closable={false}
            open={showMessage}
            footer={null}
            width={600}
            height={400}

        >
            <div className="mx-[-24px] bg-white my-[-20px] w-[600px] h-[400px]">
                <div className="h-[52px] flex-none border-b flex flex-row justify-end items-center px-4">
                    <button onClick={() => setShowMessage(false)}>
                        <IconBase icon="close-outline" size={16} color={Colors.gray[700]} />
                    </button>
                </div>
                <div className="flex flex-col w-full h-full bg-white justify-center items-center px-4 space-y-2">
                    <div className="flex flex-row items-center space-x-1">
                        <IconBase icon="warning" color={Colors.orange[400]} size={16} />
                        <span className="text-orange-400 text-llg font-medium text-center">{t("warning")}</span>
                    </div>
                    <span className="text-center text-llg">{t("warning_tags")}</span>
                </div>
            </div>
        </Modal>
        <div className="h-[52px] space-x-2 px-3 border-y flex flex-row items-center justify-between flex-none font-medium border-b text-llg">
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
            {data.actionScan === ActionScanRFIDType.SCANNING &&
                <div className="flex flex-row items-center space-x-2">
                    <Spin size="small" />
                    <span className="text-gray-700">{t("scanning")}</span>
                </div>
            }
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

                {data.dataTags.length > 0 && (data.dataTags.length !== data.product?.quantity) && data.actionScan === ActionScanRFIDType.SCANNED &&
                    <ButtonAdd template="ActionBlue" size="xs"
                        label={t("re_scan")!}
                        onClick={onReScan}
                        iconLeft="reload1-outline"
                        menus={[
                            {
                                key: 1,
                                label: t("cancel")!,
                                onClick: () => onReject(),
                                icon: <IconBase icon="close-outline" size={16} />,
                            }
                        ]}
                    />
                }
                {data.dataTags.length > 0 && (data.dataTags.length !== data.product?.quantity || isError) && data.actionCheck === ActionCheckRFIDType.CHECKED &&
                    <ButtonAdd template="ActionBlue" size="xs"
                        label={t("re_scan")!}
                        onClick={onReScan}
                        iconLeft="reload1-outline"
                        menus={[
                            {
                                key: 1,
                                label: t("cancel")!,
                                onClick: () => onReject(),
                                icon: <IconBase icon="close-outline" size={16} />,
                            }
                        ]}
                    />
                }

                {data.dataTags.length > 0 && data.dataTags.length === data.product?.quantity && data.actionScan === ActionScanRFIDType.SCANNED && data.actionCheck !== ActionCheckRFIDType.CHECKED && !checked &&
                    <ButtonAdd template="ActionBlue" size="xs"
                        label={t("check")!}
                        onClick={onCheck}
                        iconLeft="done-outline"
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

                {data.step !== AllocationRFIDStep.SUCCESS && data.dataTags.length === data.product?.quantity && data.dataTags.length > 0 && data.actionCheck === ActionCheckRFIDType.NEXT &&
                    <ButtonAdd template="ActionBlue" size="xs"
                        label={t("done")!}
                        onClick={onNext}
                        iconLeft="complete"
                        menus={[
                            {
                                key: 1,
                                label: t("cancel")!,
                                onClick: () => onReject(),
                                icon: <IconBase icon="close-outline" size={16} />,
                            }
                        ]}
                    />
                }

                {data.step !== AllocationRFIDStep.SUCCESS && data.dataTags.length > 0 && !isError && data.dataTags.length === data.product?.quantity && data.actionCheck === ActionCheckRFIDType.CHECKED &&
                    <ButtonAdd template="ActionBlue" size="xs"
                        label={t("done")!}
                        onClick={onNext}
                        iconLeft="complete"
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

                {(data.dataTags.length === 0) && data.actionScan === ActionScanRFIDType.NEW &&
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
                            {
                                key: 2,
                                label: t("check")!,
                                onClick: () => onCheck(),
                                icon: <IconBase icon="done-outline" size={16} color={"currentColor"} />,
                                disabled: data.actionScan === ActionScanRFIDType.SCANNING,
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
        </div>
    </>
})