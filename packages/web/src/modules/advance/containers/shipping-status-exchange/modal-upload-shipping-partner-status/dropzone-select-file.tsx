import classNames from 'classnames';
import { ShippingPartnerModel, StatusExChangeOfShippingPartner } from 'core-model';
import { SelectFileCase, useCreateShippingStatusExchangeContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useCallback, useEffect, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { useTranslation } from 'react-i18next';
import readXlsxFile from 'read-excel-file';
import { Colors } from 'web-assets';
import { IconBase, Toast } from 'web-components';
import { ItemDataStatusImport } from './item-data-status-import';

interface IProps {
    onSelectFileCallback?: (callback: () => Promise<void>) => void
    item: ShippingPartnerModel
}

export const DropZoneSelectFile = observer(({ onSelectFileCallback, item }: IProps) => {
    let { data } = useCreateShippingStatusExchangeContext()
    const divRef = useRef<HTMLDivElement>(null)
    const [t, i18n, ready] = useTranslation('shipping_status_exchange');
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
        data!.file = file;
        readXlsxFile(file).then((rows) => {
            let rowLists: StatusExChangeOfShippingPartner[] = []
            for (let i = 0; i < rows.length; i++) {
                if (i > 0) {
                    rowLists.push({
                        tracking_code: rows[i][0] as string | number,
                        name: rows[i][1] as string
                    })
                }
            }
            data.dataImportFromExcell = rowLists
        })
    }
    const onDownloadTemplate = () => {
    }
    useEffect(() => {
        if (onSelectFileCallback) {
            onSelectFileCallback(onUploadFormLocal)
        }

    }, [onSelectFileCallback])

    const renderTemplateUploadfile = () => {
        return <div className={classNames('w-[604px] mb-10 self-center h-[144px] border-dashed border border-gray-400 rounded flex-none ',
            { "opacity-50": isDragActive }
        )} onClick={onUploadFormLocal}>
            <div {...getRootProps()} className={"flex-none w-[604px] h-[144px] relative"}>
                <div className='w-full h-full justify-center items-center flex flex-col'>
                    <IconBase icon='cloud-upload-outline' color={Colors.green[400]} />
                    <span className='text-lg font-medium'>{t("drag_file_upload")}</span>
                    <span className=''>{t("or_click")} <button><span className='text-blue-400'>{t("target")}</span></button> {t("to_upload")}</span>
                </div>
                <input
                    id={'import_shipping_partner_status'}
                    {...getInputProps()}
                    accept="image/png, image/jpg, image/jpeg"
                    onChange={onChange}
                    multiple={false} />
                <button onClick={(e) => {
                    onDownloadTemplate()
                    e.stopPropagation()
                }}

                    className='absolute right-4 bottom-2 text-blue-400 flex items-center space-x-1'>
                    <a href={"/filtes/template_fill_shipping_partner_status.xlsx"} download="template_fill_shipping_partner_status">
                        <IconBase icon='download-outline' size={"14px"} color={"currentColor"} />
                        <span className='italic text-xs'>{t("downLoad_template_file")}</span>
                    </a>
                </button>
            </div>
        </div >
    }

    return (
        <div ref={divRef}
            className='w-full flex flex-col flex-none justify-center p-4 '>
            {(data.dataImportFromExcell.length == 0) &&
                renderTemplateUploadfile()
            }
            {data.dataImportFromExcell && data.dataImportFromExcell.length > 0 &&
                <ItemDataStatusImport
                    item={item}
                />
            }
        </div>
    );
})
