import classNames from 'classnames';
import { ContactsContextType, SelectFileCase, useImportContactsContext } from 'core-modules';
import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import { useCallback, useContext, useEffect, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { useTranslation } from 'react-i18next';
import readXlsxFile from 'read-excel-file';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, IconBase, Toast } from 'web-components';
import { DataItemImport } from '../../components/import-contact/data-item-import';

interface IProps {
    context: any;
}

export const ImportContactContainer = observer(({ context }: IProps) => {
    let { data, onClear, onSubmit } = useImportContactsContext()
    const { setImport, isImport } = useContext(context) as ContactsContextType;
    const divRef = useRef<HTMLDivElement>(null)
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'import_contact' },);
    const { cacheStore } = useCoreStores();
    useEffect(() => {
        if (isImport) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isImport])


    useEffect(() => {
        if (!isImport) {
            onClear()
        }
    }, [isImport])

    const onDrop = useCallback(async acceptedFiles => {
        if (acceptedFiles && acceptedFiles.length > 0) {
            readFile(acceptedFiles[0])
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

    var replaceHTMLCharacters = function (text) {
        let str = JSON.stringify(
            text,
            (key, val) => {
                if (typeof val === 'string') {
                    return val.replace(/[\n\r]/g, ' ');
                }
                return val;
            }
        );
        let newText = JSON.parse(str)
        str = newText.replaceAll(" ", "")
        return str;
    }

    const readFile = (file: File) => {
        try {
            if (file.size > 1000000) {
                Toast(t("file_max_size"), "error");
                return;
            }
            data!.dataMerge = [];
            data!.file = file;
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
                data!.dataHeader.forEach((item: string, index) => {
                    let result = JSON.parse(JSON.stringify(cacheStore.fieldImportContact)).find(x => replaceHTMLCharacters(x.value).trim().toLocaleLowerCase() === replaceHTMLCharacters(item).trim().toLocaleLowerCase() || replaceHTMLCharacters(item).trim().toLocaleLowerCase().includes(replaceHTMLCharacters(x.value).trim().toLocaleLowerCase()));
                    if (result) {
                        data?.dataMerge?.push(result)
                    }
                    else {
                        data?.dataMerge?.push({ key: undefined, value: undefined })
                    }
                })
            })
            console.log('dataMerge11111', data?.dataMerge)
        } catch (e) {
            console.log(e)
        }
    }
    const onDownloadTemplate = () => {
    }

    const renderTemplateUploadfile = () => {
        return <div className={classNames('w-[604px] mb-10 self-center h-[144px] border-dashed border border-gray-400 rounded flex-none ',
            { "opacity-50": isDragActive }
        )} onClick={onUploadFormLocal}>
            <div {...getRootProps()} className={"flex-none w-[604px] h-[144px] relative"}>
                <div className='w-full h-full justify-center items-center flex flex-col'>
                    <IconBase icon='cloud-upload-outline' />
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
                    onDownloadTemplate()
                    e.stopPropagation()
                }}

                    className='absolute right-4 bottom-2 text-blue-400 flex items-center space-x-1'>
                    <a href={"/filtes/template_import_lead.xlsx"} download="template_import_lead">
                        <IconBase icon='download-outline' size={"14px"} color={"currentColor"} />
                        <span className='italic text-xs'>Tải file mẫu</span>
                    </a>
                </button>
            </div>
        </div >
    }

    const onSubmitImport = async () => {
        try {

            if (!data?.file) {
                Toast(t('please_upload_file'), 'error');
                return;
            }
            showLoading();
            const res = await onSubmit();
            hideLoading();
            if (!res.status) {
                Toast(t(res.message!), "error")
            } else {
                Toast(t("check_duplicate"), "success")
                setImport(false);
            }
        } catch (e) {
            hideLoading();
        }
    }

    return (
        <div ref={divRef}
            className='w-full py-5 flex flex-col flex-none justify-center px-4 '>
            {(!data?.dataHeader || data?.dataHeader.length === 0) &&
                <div className='w-full flex justify-center flex-col'>
                    {renderTemplateUploadfile()}
                    <hr />
                    <div className='flex flex-row space-x-2 justify-end py-3 pr-3 border-t border-b border-gray-100'>
                        <ButtonBase label={t('btn_cancel')!}
                            onClick={() => { setImport(false) }}
                            template='ActionBase'
                            size='small'
                        />
                        <ButtonBase
                            iconLeft='upload-outline'
                            size='small'
                            label={t('btn_import')!}
                            onClick={onSubmitImport}
                            template='ActionBlue'
                        />
                    </div>
                </div>
            }
            {data?.dataHeader && data?.dataHeader?.length > 0 &&
                <div className='flex flex-col'>
                    <div className='space-x-6 items-center flex py-2 border-b border-dashed'>
                        <span className='text-lg font-medium'>{t('file_upload')}:</span>
                        <span className='underline'>{data.file?.name}</span>
                        <button onClick={onUploadFormLocal}>
                            <div className='justify-center items-center flex flex-row text-blue-400 space-x-2'>
                                <IconBase icon='cloud-upload-outline' size={"14px"} color="currentColor" />
                                <span className='text-xs italic'>{t("upload_file_other")}</span>
                            </div>
                        </button>
                    </div>
                    <DataItemImport />
                    <div className="flex flex-row space-x-[6px] w-full py-4 border-t border-dashed border-gray-200">
                        <span className="text-black">{t('desc_bottom')}</span>
                        <span className="text-blue-400">3 tháng gần đây</span>
                    </div>
                    <div className="flex flex-row space-x-[6px] w-full py-3 items-center justify-end border-y border-gray-100">
                        <ButtonBase
                            size='xs'
                            label={t('btn_cancel') || ''}
                            onClick={() => setImport(false)}
                        />
                        <ButtonBase
                            template='ActionBlue'
                            size='xs'
                            label={t('btn_import') || ''}
                            onClick={onSubmitImport}
                        />
                    </div>
                </div>
            }
        </div>
    );
})
