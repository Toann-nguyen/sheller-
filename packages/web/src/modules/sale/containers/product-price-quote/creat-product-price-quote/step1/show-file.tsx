import { Modal } from "antd";
import { SelectFileCase, useCreateProductPriceQuotesContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from 'react';
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase, Toast } from "web-components";
import { ModalEditNameDocument } from "./attach";

export const ShowFile = observer(() => {
    const [closeModal, onCloseModal] = useState<boolean>(false)
    const { data, uploadDocuments, deleteFileDocument } = useCreateProductPriceQuotesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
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

        const res = await deleteFileDocument();
        if (!res.status) {
            Toast(t(res.message || ''), 'error');
        } else {
            Toast(t(res.message || ''), 'success');
        }
    }

    const onUploadFormLocal = async () => {
        const select_file_case = new SelectFileCase("file", true, ".xls, .xlsx, .doc, .docx, .pdf");
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        Array.from(files).forEach(file => readFile(file));

        const res = await uploadDocuments();
        if (!res.status) {
            Toast(t(res.message || ''), 'error');
        } else {
            Toast(t(res.message || ''), 'success');
        }
    }
    const readFile = (file) => {
        data!.file_documents = [file];
        console.log(data!.file_documents, "file")
    }

    return (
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
                {[data.documents].map((item: any, index) =>
                    <div key={index} className="flex flex-row items-center border-b border-gray-100">
                        <div className="w-8 h-full px-3 py-2 border-r border-gray-100">
                            <span className="text-black">{index + 1}</span>
                        </div>
                        <div className="group2 w-full flex flex-row space-x-1 px-3 py-2">
                            <div className="w-3/12">
                                <a onClick={() => window.open(item?.url, "_blank")}>
                                    <span className="text-blue-600 underline underline-offset-2">{item?.filename}</span>
                                </a>
                            </div>
                            <div className="w-3/12">
                                <span className="">{moment(item?.created_at).format("DD/MM/YYYY")}</span>
                            </div>
                            <div className="w-3/12">
                                <span className="">{item?.created_by_name}</span>
                            </div>
                            <div className="w-1/12">
                                <span className="">{bytesToSize(item?.filesize)}</span>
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
    )
})
