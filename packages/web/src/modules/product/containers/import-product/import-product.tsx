import classNames from 'classnames';
import { ProductListingsContextType, SelectFileCase, useImportProductContext } from 'core-modules';
import { ImportProductModel } from 'core-server';
import { observer } from 'mobx-react';
import { useCallback, useContext, useEffect, useReducer, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { useTranslation } from 'react-i18next';
import readXlsxFile from 'read-excel-file';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, IconBase, Toast } from 'web-components';
import { OverviewImportProductList } from './list-overview-product-import';
interface IProps {
    context: any;
}

export const ImportProductContainer = observer(({ context }: IProps) => {
    const divRef = useRef<HTMLDivElement>(null)
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'import' });
    const { isImport, setImport, onRefresh } = useContext(context) as ProductListingsContextType;
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const { data, onImportProduct } = useImportProductContext()
    useEffect(() => {
        if (isImport) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isImport])


    useEffect(() => {
        if (!isImport) {
            // onClear()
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
        if (file.size > 1000000) {
            Toast(t("file_max_size"), "error");
            return;
        }

        let dataProduct: ImportProductModel[] = [];
        let isCheck = true;
        readXlsxFile(file).then((rows) => {
            for (let index = 0; index < rows.length; index++) {
                const item: any = rows[index];
                if (index > 0) {
                    if (!item[1] || !item[3] || !item[2] || !item[6]) {
                        isCheck = false;
                    }
                    let obj: ImportProductModel = {
                        name: item[1],
                        sku: item[3],
                        barcode: item[4],
                        unit: String(item[6]).toLocaleLowerCase(),
                        price: item[7],
                        imei: item[8],
                        description: item[9],
                        typeImport: item[2],
                        id_temp: String(index),
                    }
                    dataProduct.push(obj);
                }
            }
            if (!isCheck) {
                Toast(t("error_import_file"), "error");
                return;
            }
            data!.file = file;
            data.dataProduct = dataProduct;
            forceUpdate();
        })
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
                    <a href={"/filtes/template_import_product.xlsx"} download="template_import_lead">
                        <IconBase icon='download-outline' size={"14px"} color={"currentColor"} />
                        <span className='italic text-xs'>{t("download_template")}</span>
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
            const res = await onImportProduct();
            hideLoading();
            if (!res.status) {
                Toast(res.message, "error")
            } else {
                Toast(t("import_success"), "success")
                setImport(false);
            }
        } catch (e) {
            hideLoading();
        }
    }
    return (
        <div ref={divRef}
            className='w-full py-5 flex flex-col flex-none justify-center px-4 '>
            {(!data?.file) &&
                <div className='w-full flex justify-center flex-col'>
                    {renderTemplateUploadfile()}
                    {/* <hr />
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
                    </div> */}
                </div>
            }
            {data.dataProduct.length > 0 &&
                <div className='w-full h-[600px] min-h-[400px] overflow-y-auto'>
                    <OverviewImportProductList data={data.dataProduct} />
                </div>
            }
            <div className="flex flex-row space-x-[6px] w-full py-3 items-center justify-end border-y border-gray-100">
                <ButtonBase
                    size='xs'
                    label={t('btn_cancel') || ''}
                    onClick={() => {
                        setImport(false)
                        data.file = undefined;
                        data.dataProduct = [];
                    }}
                />
                <ButtonBase
                    template='ActionBlue'
                    size='xs'
                    label={t('btn_import') || ''}
                    onClick={onSubmitImport}
                />
            </div>
        </div>
    );
})
