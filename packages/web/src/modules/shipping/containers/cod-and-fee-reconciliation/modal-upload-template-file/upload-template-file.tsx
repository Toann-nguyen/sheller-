import { ExclamationCircleOutlined } from '@ant-design/icons';
import { Modal } from "antd";
import classNames from "classnames";
import { TransportForControllDetailModel } from 'core-model';
import { SelectFileCase, UploadFileCase, useCreateControllingBillsContext } from "core-modules";
import { BillOfLadingForControlModel, IOrder, OrderAPI, OrderNeedToBeChecked, PackageTransportModelExtend, ShippingAPI, TransportINforImportFromExcell } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useTranslation } from 'react-i18next';
import readXlsxFile from "read-excel-file";
import { Colors } from "web-assets";
import { uploadProcessService } from "web-common";
import { ButtonBase, IconBase, Loading, Toast } from "web-components";
import { DataItemImport } from "./import-bill-of-lading/data-item-import";
import "./upload-template-file.css";

interface IProps {
    isOpenModal: boolean
    onCloseModal: (value: boolean) => void
}

export const ModalUploadTemplateFile = observer(({ onCloseModal, isOpenModal }: IProps) => {
    const [t, i18n, ready] = useTranslation("shipping", { keyPrefix: "fee_and_code_reconciliation" });
    const { data, } = useCreateControllingBillsContext()
    const [isFetching, setFetching] = useState(false)

    const onCancelModal = () => {
        onCloseModal(false)
        // data.dataImportFromExcell = []
        // data.reconcilation_files = []
        // data.dataHeader = []
        // data.dataFirstRow = []
    }

    const onShowModalNotFound = async () => {
        Modal.confirm({
            title: t("warnning"),
            icon: <ExclamationCircleOutlined />,
            content: t("message_data_excell_not_found"),
            okText: t("confirm"),
            cancelText: t("cancel"),
            onOk() {
            },
            onCancel() {
            }
        });
    };

    const onShowModalFound = (dataFound: PackageTransportModelExtend[], totalImport) => {

        let dataNotFound = data.dataImportFromExcell.filter(el => !dataFound.find(obj => obj.transport_code == el.transportCode))
        console.log(dataNotFound, "dât not found")
        Modal.confirm({
            title: t("warnning"),
            icon: <ExclamationCircleOutlined />,
            content: renderBillOfLadingNotFound({ dataFound, totalImport, dataNotFound }),
            okText: t("confirm"),
            cancelText: t("cancel"),
            onOk() {
                onMappingDataFromExcell(dataFound)
            },
            onCancel() {
            }
        });
    }

    const onMappingDataFromExcell = async (dataMapping: TransportForControllDetailModel[]) => {
        let orderIdArray = dataMapping.map(el => el.order_id).join(",")
        dataMapping.forEach((transportPack: TransportForControllDetailModel) => {
            let indexExit = data.dataOrder.findIndex(x => x.id == transportPack.order_id)
            let dataExcellMapping = data.dataImportFromExcell.find(el => el.transportCode == transportPack.transport_code)
            if (indexExit != undefined && indexExit >= 0) {
                data.dataOrder = data.dataOrder?.map((obj, index) => {
                    if (index == indexExit) {
                        let billOfLadingExit = obj.bill_of_lading.find(el => el.transport_code == transportPack.transport_code)
                        if (!billOfLadingExit) {
                            let newBillOfLalding = { ...new BillOfLadingForControlModel(), ...transportPack }
                            newBillOfLalding.shipping_address_to = dataExcellMapping?.shipping_address_to
                            newBillOfLalding.shipping_address_from = dataExcellMapping?.shipping_address_from
                            newBillOfLalding.ship_vendor_specification_name = dataExcellMapping?.specification
                            newBillOfLalding.ship_vendor_long = dataExcellMapping?.length ? Number(dataExcellMapping?.length) : 0
                            newBillOfLalding.ship_vendor_width = dataExcellMapping?.width ? Number(dataExcellMapping?.width) : 0
                            newBillOfLalding.ship_vendor_height = dataExcellMapping?.height ? Number(dataExcellMapping?.height) : 0
                            newBillOfLalding.ship_vendor_weight = dataExcellMapping?.weight ? Number(dataExcellMapping?.weight) : 0
                            newBillOfLalding.ship_vendor_fee = dataExcellMapping?.fee ? Number(dataExcellMapping?.fee) : 0
                            newBillOfLalding.delivery_status = dataExcellMapping?.status
                            obj.bill_of_lading.push(newBillOfLalding)
                        }
                    }
                    return obj;
                })
            } else {
                let model = { ...new OrderNeedToBeChecked(), ...transportPack.order_info, id: transportPack.order_id };
                let newBillOfLalding = { ...new BillOfLadingForControlModel(), ...transportPack }
                newBillOfLalding.shipping_address_to = dataExcellMapping?.shipping_address_to
                newBillOfLalding.shipping_address_from = dataExcellMapping?.shipping_address_from
                newBillOfLalding.ship_vendor_specification_name = dataExcellMapping?.specification
                newBillOfLalding.ship_vendor_long = dataExcellMapping?.length ? Number(dataExcellMapping?.length) : 0
                newBillOfLalding.ship_vendor_width = dataExcellMapping?.width ? Number(dataExcellMapping?.width) : 0
                newBillOfLalding.ship_vendor_height = dataExcellMapping?.height ? Number(dataExcellMapping?.height) : 0
                newBillOfLalding.ship_vendor_weight = dataExcellMapping?.weight ? Number(dataExcellMapping?.weight) : 0
                newBillOfLalding.ship_vendor_fee = dataExcellMapping?.fee ? Number(dataExcellMapping?.fee) : 0
                newBillOfLalding.delivery_status = dataExcellMapping?.status
                model.bill_of_lading = [newBillOfLalding as any]
                data.dataOrder = [...data.dataOrder || [], model];
            }
        });
        let orderResponse = await OrderAPI.listOrders({
            is_skip_warehouse: 1,
            id: orderIdArray
        })
        if (orderResponse.Status) {
            data.dataOrder = data.dataOrder.map(el => {
                const findId = orderResponse.Data.data.find((order: IOrder) => order.id == el.id)
                if (findId) {
                    el = { ...findId, bill_of_lading: el.bill_of_lading }
                }
                return el
            })
        }
    }


    const onConfirmImport = async () => {
        onCancelModal()
        try {
            let trackingCodeArray = data.dataImportFromExcell.map(el => el.transportCode)
            if (trackingCodeArray && trackingCodeArray.length > 0) {
                let res = await ShippingAPI.listShippingProcess({
                    transport_code: trackingCodeArray.join(",")
                })
                if (res.Status) {
                    if (res.Data.data.length == 0) {
                        onShowModalNotFound()
                    } else {
                        onShowModalFound(res.Data.data, data.dataImportFromExcell.length)
                    }
                }
            }
        } catch (error) {
            console.log(error, "error")
        }

    }

    const checkFilePassCondition = async (file: File) => {
        let pass = true
        let fileAlreadyUpload = data.reconcilation_files?.find(el => el.filename == file.name)
        if (file.size > 1000000) {
            Toast(t("file_max_size"), "error");
            pass = false
        }
        if (fileAlreadyUpload) {
            Toast(t("file_allready_exits"), "warning");
            pass = false
        }
        return pass
    }

    const onUploadFormLocal = async () => {
        const select_file_case = new SelectFileCase("file", false, ".xls, .xlsx");
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        let pass = await checkFilePassCondition(files[0])
        if (pass) {
            uploadFileSingle(files[0])
        }
    }

    const onDrop = useCallback(async acceptedFiles => {
        let pass = await checkFilePassCondition(acceptedFiles)
        if (pass) {
            uploadFileSingle(acceptedFiles)
        }
    }, [])

    const onChange = async (e) => {
        if (e.target.files && e.target.files.length > 0) {
            let pass = await checkFilePassCondition(e.target.files)
            if (pass) {
                uploadFileSingle(e.target.files)
            }
        }
    }

    const uploadFileSingle = async (file: File) => {
        let uc = new UploadFileCase(file, file.name);
        setFetching(true)
        uploadProcessService.doJob(uc, true).then(async (resFile) => {
            data.reconcilation_files = [...data.reconcilation_files || [], { id: resFile.id, filename: file.name, filesize: file.size }]
            readFileSingle(resFile.id, file)
            showFileHeader(file)
            setFetching(false)
        })
    }

    const showFileHeader = (file: File) => {
        readXlsxFile(file).then((rows) => {
            let newRowHeader: string[] = []
            let dataFirstRow: string[] = []
            rows[0].forEach((item: any, index: number) => {
                if (item) {
                    newRowHeader.push(item);
                    dataFirstRow.push(rows[1][index] as string)
                }
            })
            data!.dataHeader = newRowHeader as string[];
            data!.dataFirstRow = dataFirstRow;
        })
    }

    const readFileSingle = (id: number, file: File) => {
        readXlsxFile(file).then((rows) => {
            for (let i = 0; i < rows.length; i++) {
                if (i > 0) {
                    let newDataExcell = new TransportINforImportFromExcell()
                    newDataExcell.fileUploadId = id
                    newDataExcell.transportCode = rows[i][0] as any
                    newDataExcell.packageCode = rows[i][1] as any
                    newDataExcell.orderCode = rows[i][2] as any
                    newDataExcell.shipping_address_from = rows[i][3] as any
                    newDataExcell.shipping_address_to = rows[i][4] as any
                    newDataExcell.specification = rows[i][5] as any
                    newDataExcell.length = rows[i][6] as any
                    newDataExcell.width = rows[i][7] as any
                    newDataExcell.height = rows[i][8] as any
                    newDataExcell.weight = rows[i][9] as any
                    newDataExcell.fee = rows[i][10] as any
                    newDataExcell.status = rows[i][11] as any
                    data.dataImportFromExcell?.push(newDataExcell)
                }
            }
        })
    }

    const onRemoveFile = (id) => {
        data.reconcilation_files = data.reconcilation_files?.filter(el => el.id != id)
        data.dataImportFromExcell = data.dataImportFromExcell.filter(el => el.fileUploadId != id)
    }

    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, noClick: true, disabled: false })

    const renderTemplateUploadfile = () => {

        return <div className={classNames('w-[604px] mt-5 h-[144px] border-dashed border border-gray-400 rounded flex-none ',
            { "opacity-50": isDragActive }
        )} onClick={onUploadFormLocal}>
            <div {...getRootProps()} className={"flex-none w-[604px] h-[144px] relative"}>
                <div className='w-full h-full justify-center items-center flex flex-col'>
                    <IconBase icon='cloud-upload-outline' color={Colors.green[400]} />
                    <span className='text-lg font-medium'>{t("drag_file_upload")}</span>
                    <span className=''>{t("or_click")} <button><span className='text-blue-400'>{t("target")}</span></button> {t("to_upload")}</span>
                </div>
                <input
                    id={'import_contact'}
                    {...getInputProps()}
                    accept="image/png, image/jpg, image/jpeg"
                    onChange={onChange}
                    multiple={false} />
                <button onClick={(e) => {
                    e.stopPropagation()
                }}

                    className='absolute right-4 bottom-2 text-blue-400 flex items-center space-x-1'>
                    <a href={"/filtes/template_import_shipvendor_tranport_info.xlsx"} download="template_import_shipvendor_tranport_info">
                        <IconBase icon='download-outline' size={"14px"} color={"currentColor"} />
                        <span className='italic text-xs'>{t("upload_template_file")}</span>
                    </a>
                </button>
            </div>
        </div >
    }

    const renderBillOfLadingNotFound = ({ dataFound, dataNotFound, totalImport }) => {

        return (
            <div className='flex flex-col'>
                <span>{t("message_data_excell_found", {
                    system_item_found: dataFound.length,
                    data_import_excell: totalImport
                })}</span>

                <span>{t("bill_of_lading_not_found")}</span>
                <div className='w-full h-[100px] overflow-y-auto flex flex-col'>
                    {dataNotFound.map((el, index) => (
                        <span className={"text-blue-300"} key={index}>{el.transportCode}</span>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <Modal
            closable={false}
            open={isOpenModal}
            footer={null}
            className='ant-modal-upload-bill-template'
        >
            <div className='w-full h-[600px] flex flex-col'>
                <div className="w-full h-[52px] flex flex-row flex-none justify-between items-center px-4 border-b border-gray-100">
                    <span className="text-llg font-medium">{t("upload_for_real_cargo_file")}</span>
                    <button
                        onClick={() => {
                            onCloseModal(false);
                        }}
                    >
                        <IconBase icon="close-outline" size={21} />
                    </button>
                </div>

                <div className="w-full h-full flex flex-row justify-center overflow-y-auto">
                    {!isFetching && (data.reconcilation_files?.length == 0) &&
                        renderTemplateUploadfile()
                    }
                    {isFetching &&
                        <div className="w-full h-full flex flex-col items-center justify-center">
                            <Loading />
                        </div>
                    }
                    {!isFetching && data.reconcilation_files && data.reconcilation_files.length > 0 &&
                        <div className="w-full flex flex-col">
                            <div className='flex flex-col py-2 px-3 border-b border-gray-100'>
                                <div className="flex flex-row space-x-2">
                                    <span className='text-lg font-medium'>{t('file_upload')}:</span>
                                    <button onClick={onUploadFormLocal}>
                                        <div className='justify-center items-center flex flex-row text-blue-400 space-x-2'>
                                            <IconBase icon='cloud-upload-outline' size={"14px"} color="currentColor" />
                                            <span className='text-xs italic'>{t("upload_file_other")}</span>
                                        </div>
                                    </button>
                                </div>
                                <div>
                                    {data.reconcilation_files?.map((item, index) => (
                                        <div key={index} className="flex flex-row space-x-2 items-center">
                                            <span className='underline'>{item.filename}</span>
                                            <button onClick={() => onRemoveFile(item.id)}>
                                                <IconBase icon='delete-outline' size={"14px"} color="currentColor" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {data.dataHeader.length > 0 && <DataItemImport />}
                        </div>
                    }
                </div>
                <div className="flex flex-row w-full items-center h-[52px] justify-end space-x-3 py-3 px-3 border-t-[1px]">
                    <ButtonBase
                        template='ActionBase'
                        size='small'
                        label={t('button_cancel') || ''}
                        onClick={() => onCancelModal()}
                    />
                    <ButtonBase
                        iconLeft="save"
                        template='ActionBlue'
                        size='small'
                        label={t('starting_import') || ''}
                        onClick={() => onConfirmImport()}
                    />
                </div>
            </div>
        </Modal>
    );
})