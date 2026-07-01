import { Modal } from "antd";
import classNames from "classnames";
import { SelectFileCase, useCreateAdvanceRefundMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CheckBox, IconBase, InputEditing, Toast } from "web-components";

export const TabAttachmentCreateAdvanceMoney = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [closeModal, onCloseModal] = useState<boolean>(false)
    const { data, uploadDocuments, deleteFileDocument } = useCreateAdvanceRefundMoneyContext();
    const onDrop = useCallback(async acceptedFiles => {
        if (acceptedFiles && acceptedFiles.length > 0) {
            readFile(acceptedFiles)
            if (data.file_documents && data.file_documents.length > 0) {
                uploadFile();
            }
        }
    }, [])


    const uploadFile = async () => {
        showLoading()
        const res = await uploadDocuments();
        if (!res.status) {
            Toast(t("upload_document_failed") || '', 'error');
        } else {
            Toast(t("upload_document_success") || '', 'success');
        }
        hideLoading()
    }

    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, noClick: true, disabled: false })

    const onUploadFormLocal = async () => {
        const select_file_case = new SelectFileCase("file", true, ".xls, .xlsx, .doc, .docx, .pdf");
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        Array.from(files).forEach(file => readFile(file));
        uploadFile()
    }

    const readFile = (file) => {
        data!.file_documents = [...data?.file_documents!, file];
    }

    const renderTemplateUploadfile = () => {
        return <div className="w-full py-[30px] flex justify-center items-center">
            <div className={classNames('w-[278px] self-center h-[88px] bg-gray-50 flex-none ',
                { "opacity-50": isDragActive },
            )} onClick={onUploadFormLocal}>
                <div {...getRootProps()} className={"flex-none w-[278px] h-[88px] relative"}>
                    <div className={classNames('w-full h-full justify-center items-center flex flex-col hover:text-blue-600')}>
                        <IconBase icon='cloud-upload-outline' size={'40px'} color="currentColor" />
                        <span className={classNames('text-md text-gray-700')}>
                            {t("or_click")} <button><span className={classNames('text-blue-400')}> {t("target")}</span></button> {t("to_upload")}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    }

    const bytesToSize = (bytes) => {
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        if (bytes == 0) return '';
        const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)).toString(), 10);
        if (i === 0) return `${bytes} ${sizes[i]}`;
        return `${(bytes / (1024 ** i)).toFixed(1)} ${sizes[i]}`;
    }

    const addItemEdit = (item) => {
        data!.edit_document = item
        onCloseModal(true);
    }

    const removeFile = async (item) => {
        data!.documents_selected = [item];
        showLoading()
        const res = await deleteFileDocument();
        if (!res.status) {
            Toast(t("remove_document_failed") || '', 'error');
        } else {
            Toast(t("remove_document_success") || '', 'success');
        }
        hideLoading()
    }

    return (
        <div className='w-full flex flex-col flex-none border-b border-gray-100'>
            {data.attachments && data.attachments?.length == 0 && (
                renderTemplateUploadfile()
            )}
            {data.attachments && data.attachments?.length > 0 &&
                <div className='w-full flex flex-col'>
                    <div className="w-full py-3 px-3 border-b border-gray-100">
                        <button className="flex flex-row items-center space-x-1"
                            onClick={onUploadFormLocal}
                        >
                            <IconBase icon="add-outline" size={12} color={Colors.blue[400]} />
                            <span className="text-blue-400">{t('upload')}</span>
                        </button>
                    </div>
                    <div className="w-full flex flex-col">
                        {data.attachments?.map((item, index) =>
                            <div key={index} className="flex flex-row items-center border-b border-gray-100">
                                <div className="w-8 h-full px-3 py-2 border-r border-gray-100">
                                    <span className="text-black">{index + 1}</span>
                                </div>
                                <div className="group2 w-full flex flex-row space-x-1 px-3 py-2">
                                    <div className="w-3/12">
                                        <a onClick={() => window.open(item.url, "_blank")}>
                                            <span className="text-blue-600 underline underline-offset-2">{item.filename}</span>
                                        </a>
                                    </div>
                                    <div className="w-3/12">
                                        <span className="">{moment(item.created_at).format("DD/MM/YYYY")}</span>
                                    </div>
                                    <div className="w-3/12">
                                        <span className="">{item.created_by_name}</span>
                                    </div>
                                    <div className="w-1/12">
                                        <span className="">{bytesToSize(item.filesize)}</span>
                                    </div>
                                    <div className="w-2/12 flex flex-row space-x-[17px] items-center justify-end">
                                        <button className="group2-hover:visible group2-focus-within:visible invisible"
                                            onClick={() => addItemEdit(item)}
                                        >
                                            <IconBase icon="edit-outline" size={12} />
                                        </button>
                                        <button onClick={() => removeFile(item)}>
                                            <IconBase icon="delete-outline" size={12} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="w-full pl-[18px] pt-[14px] pb-7">
                        <CheckBox
                            primary
                            checked={data?.confirm_documents}
                            label={t('confirm_documents') || ''}
                            onChange={() => data!.confirm_documents = !data?.confirm_documents}
                        />
                    </div>

                    <Modal
                        closable={false}
                        open={closeModal}
                        footer={null}
                        onCancel={() => {
                            onCloseModal(false);
                        }}
                        className='ant-edit-name-document'
                    >
                        <ModalEditNameDocument
                            onCloseModal={(value) => onCloseModal(value)}
                        />
                    </Modal>
                </div>
            }
        </div >
    );
})
interface IProps {
    onCloseModal: (value: boolean) => void;
}

export const ModalEditNameDocument = observer(({ onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data, editNameDocument } = useCreateAdvanceRefundMoneyContext();

    const onSubmit = async () => {
        showLoading()
        let res = await editNameDocument();
        if (res.status) {
            Toast(t("edit_document_success") || '', 'success');
            onCloseModal(false);
        } else {
            Toast(t("edit_document_failed") || '', 'error');
        }
        hideLoading()
    }

    return (
        <div className='flex flex-col justify-between'>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('title_modal_edit_name')}</span>
                    <button onClick={() => { onCloseModal(false) }}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='flex-none h-[62px] w-full'>
                <div className="flex w-full h-full px-4 justify-start items-center">
                    <InputEditing
                        autoFocus
                        value={data?.edit_document?.filename || ''}
                        onChange={(value) => data!.edit_document!.filename = value}
                    />
                </div>
            </div>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase size='xs' label={t('cancel') || ''} onClick={() => onCloseModal(false)} />
                    <ButtonBase
                        template='ActionBlueOutline'
                        size='xs'
                        label={t('button_save_name') || ''}
                        onClick={onSubmit}
                    />
                </div>
            </div>
        </div>
    );
})