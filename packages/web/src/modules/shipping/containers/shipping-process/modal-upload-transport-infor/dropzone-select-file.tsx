import classNames from 'classnames';
import { SelectFileCase, useManagementShippingProcessContext } from 'core-modules';
import { DataListBillOfLadingImPortFromExcell } from 'core-server';
import { observer } from 'mobx-react';
import { useCallback, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { useTranslation } from 'react-i18next';
import readXlsxFile from 'read-excel-file';
import { Colors } from 'web-assets';
import { IconBase, Toast } from 'web-components';
import { DataItemImport } from './data-item-import';


interface IProps {
    item: any
}

export const DropZoneSelectFile = observer(({ item }: IProps) => {
    let { dataShippingProcess } = useManagementShippingProcessContext()
    const divRef = useRef<HTMLDivElement>(null)
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' },);
    const onDrop = useCallback(async acceptedFiles => {
        if (acceptedFiles && acceptedFiles.length > 0) {
            readFile(acceptedFiles)
        }
    }, [])
    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, noClick: true, disabled: false })

    const onChange = async (e) => {
        if (e.target.files && e.target.files.length > 0) {
            readFile(e.target.files[0])
        }
    }

    const onUploadFormLocal = async () => {
        const select_file_case = new SelectFileCase("file", false, ".xls, .xlsx");
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        readFile(files[0])
    }

    const readFile = (file: File) => {
        if (file.size > 1000000) {
            Toast(t("file_max_size"), "error");
            return;
        }

        dataShippingProcess!.file = file;
        readXlsxFile(file).then((rows) => {
            let newRowHeader: string[] = []
            let dataFirstRow: string[] = []
            rows[0].forEach((item: any, index: number) => {
                if (item) {
                    newRowHeader.push(item);
                    dataFirstRow.push(rows[1][index] as string)
                }
            })
            dataShippingProcess!.dataHeader = newRowHeader as string[];
            dataShippingProcess!.dataFirstRow = dataFirstRow;

            for (let i = 0; i < rows.length; i++) {
                if (i > 0) {
                    let newDataExcell = new DataListBillOfLadingImPortFromExcell()
                    newDataExcell.orderCode = rows[i][0] as string
                    newDataExcell.packageCode = rows[i][1] as string
                    newDataExcell.transportCode = rows[i][2] as string
                    dataShippingProcess.dataImportFromExcel?.push(newDataExcell)
                }
            }
        })
    }
    const onDownloadTemplate = () => {
    }

    const renderTemplateUploadfile = () => {
        return <div className={classNames('w-[604px] self-center h-[144px] border-dashed border border-gray-400 rounded flex-none ',
            { "opacity-50": isDragActive }
        )} onClick={onUploadFormLocal}>
            <div {...getRootProps()} className={"flex-none w-[604px] h-[144px] relative"}>
                <div className='w-full h-full justify-center items-center flex flex-col'>
                    <IconBase icon='cloud-upload-outline' color={Colors.green[400]} />
                    <span className='text-lg font-medium'>{t("drag_file_upload")}</span>
                    <span className=''>{t("or_click")} <button><span className='text-blue-400'>{t("target")}</span></button> {t("to_upload")}</span>
                </div>
                <input
                    // id={'import_shipping_partner_status'}
                    {...getInputProps()}
                    accept="image/png, image/jpg, image/jpeg"
                    onChange={onChange}
                    multiple={false} />
                <button onClick={(e) => {
                    onDownloadTemplate()
                    e.stopPropagation()
                }}

                    className='absolute right-4 bottom-2 text-blue-400 flex items-center space-x-1'>
                    <a href={"/filtes/template_import_bill_of_ladding_code.xlsx"} download="template_import_bill_of_ladding_code">
                        <IconBase icon='download-outline' size={"14px"} color={"currentColor"} />
                        <span className='italic text-xs'>{t("download_template_file")}</span>
                    </a>
                </button>
            </div>
        </div >
    }

    return (
        <div ref={divRef}
            className='w-full min-h-[300px] flex flex-col flex-none'>
            {(!dataShippingProcess?.dataHeader || dataShippingProcess?.dataHeader.length === 0) &&
                <div className='flex-1 flex flex-col justify-center items-center'>
                    {renderTemplateUploadfile()}
                </div>
            }
            {dataShippingProcess?.dataHeader && dataShippingProcess?.dataHeader?.length > 0 &&
                <div className='flex flex-col'>
                    <div className='space-x-6 items-center flex py-2 px-4 border-b border-dashed'>
                        <span className='text-lg font-medium'>{t('file_upload')}:</span>
                        <span className='underline'>{dataShippingProcess.file?.name}</span>
                        <button onClick={onUploadFormLocal}>
                            <div className='justify-center items-center flex flex-row text-blue-400 space-x-2'>
                                <IconBase icon='cloud-upload-outline' size={"14px"} color="currentColor" />
                                <span className='text-xs italic'>{t("upload_file_other")}</span>
                            </div>
                        </button>
                    </div>
                    <DataItemImport />
                </div>
            }
        </div>
    );
})
