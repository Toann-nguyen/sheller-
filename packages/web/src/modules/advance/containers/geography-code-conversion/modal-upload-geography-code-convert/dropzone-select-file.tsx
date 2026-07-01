import classNames from 'classnames';
import { ADD_GEOGRAPHY_OPTION, ShippingPartnerModel } from 'core-model';
import { SelectFileCase, useGeographyCodeOcnvertionContext } from 'core-modules';
import { AdministrativeUnitExtension } from 'core-server';
import { observer } from 'mobx-react';
import { useCallback, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { useTranslation } from 'react-i18next';
import readXlsxFile from 'read-excel-file';
import { Colors } from 'web-assets';
import { IconBase, Toast } from 'web-components';

interface IProps {
    item: ShippingPartnerModel
}

export const DropZoneSelectFile = observer(({ item }: IProps) => {
    let { data } = useGeographyCodeOcnvertionContext()
    const divRef = useRef<HTMLDivElement>(null)
    const [t, i18n, ready] = useTranslation('geography-code-conversion');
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
        data!.file = files[0];
        console.log(data.file, "file name")
        readFile(files[0])
    }

    const readFile = (file: File) => {
        try {
            if (file.size > 1000000) {
                Toast(t("file_max_size"), "error");
                return;
            }
            readXlsxFile(file).then((rows) => {
                let dataFromExcell: AdministrativeUnitExtension[] = []
                if (rows && rows.length > 0) {
                    for (let i = 1; i < rows.length; i++) {
                        if (i > 0) {
                            if (rows[i].every(el => Boolean(el) === false)) continue
                            let adminisetrative = new AdministrativeUnitExtension()
                            adminisetrative.ship_vendor_administrative_name = rows[i][0] as any
                            adminisetrative.gso_id = rows[i][1] as any
                            adminisetrative.shipping_vendor_gso_id = rows[i][2] as any
                            dataFromExcell.push(adminisetrative)
                        }
                    }
                    data.dataImportFromExcell = dataFromExcell
                }
            })
        } catch (error) {
            console.log(error, "eror")
        }
    }

    const SwitchFilePath = () => {
        let filePath = ""
        if (data.addOption == ADD_GEOGRAPHY_OPTION.PROVINCE) {
            filePath = "/filtes/template_import_province_code_conversoion.xlsx"
        }
        if (data.addOption == ADD_GEOGRAPHY_OPTION.DISTRICT) {
            filePath = "/filtes/template_import_district_code_conversoion.xlsx"
        }
        if (data.addOption == ADD_GEOGRAPHY_OPTION.WARD) {
            filePath = "/filtes/template_import_ward_code_conversoion.xlsx"
        }
        return filePath
    }


    const templateFileName = (): string => {
        let fileName = ""
        if (data.addOption == ADD_GEOGRAPHY_OPTION.PROVINCE) {
            fileName = "template_import_province_code_conversoion"
        }
        if (data.addOption == ADD_GEOGRAPHY_OPTION.DISTRICT) {
            fileName = "template_import_district_code_conversoion"
        }
        if (data.addOption == ADD_GEOGRAPHY_OPTION.WARD) {
            fileName = "template_import_ward_code_conversoion"
        }
        return fileName
    }

    const renderTemplateUploadfile = () => {
        return (
            <div className={classNames('w-[604px] mb-10 self-center h-[144px] border-dashed border border-gray-400 rounded flex-none ',
                { "opacity-50": isDragActive }
            )} onClick={onUploadFormLocal}>
                <div {...getRootProps()} className={"flex-none w-[604px] h-[144px] relative"}>
                    <div className='w-full h-full justify-center items-center flex flex-col'>
                        <IconBase icon='cloud-upload-outline' color={Colors.green[400]} />
                        <span className='text-lg font-medium'>{t("drag_file_upload")}</span>
                        <span className=''>{t("or_click")} <button><span className='text-blue-400'>{t("target")}</span></button> {t("to_upload")}</span>
                    </div>
                    <input
                        id={'import_administrative_unit_code_convert'}
                        {...getInputProps()}
                        accept="image/png, image/jpg, image/jpeg"
                        onChange={onChange}
                        multiple={false} />
                    <button onClick={(e) => {
                        e.stopPropagation()
                    }}

                        className='absolute right-4 bottom-2 text-blue-400 flex items-center space-x-1'>
                        <a
                            href={SwitchFilePath()}
                            download={templateFileName()}>
                            <IconBase icon='download-outline' size={"14px"} color={"currentColor"} />
                            <span className='italic text-xs'>{t("downLoad_template_file")}</span>
                        </a>
                    </button>
                </div>
            </div >
        )
    }

    return (
        <div ref={divRef}
            className='w-full flex flex-col flex-none justify-center p-4 '>
            {data.dataImportFromExcell.length === 0 ?
                renderTemplateUploadfile()
                :
                <div className='flex flex-col items-center justify-center space-y-2 h-[150px]'>
                    <div className='flex flex-row space-x-2 items-center'>
                        <IconBase
                            icon='complete'
                            color={Colors.green[400]}
                            size={40}
                        />
                        <span className='text-md font-medium'>{t("upload_file_sucesss")}</span>
                    </div>
                    <div className='flex flex-row space-x-1'>
                        <span className='text-gray-500'>{data.file ? data.file.name : ""}</span>
                        <button
                            className='text-blue-300 underline'
                            onClick={onUploadFormLocal}
                        >
                            {t("upload_other_file")}
                        </button>
                    </div>
                </div>
            }
        </div>
    );
})
