import { Modal } from "antd";
import { SelectFileCase, WarehouseImportProductsContext, WarehouseImportProductsContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ModalSyncCheckProducts } from "src/modules/warehouse/components/create-import-warehouse/modal-sync-check-products/modal-sync-check-products";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import '../../../components/create-import-warehouse/modal-sync-check-products/modal-sync-check-products.css';

export const ImportFileProductHeader = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [closeModal, onCloseModal] = useState<boolean>(false)

    const {
        readFile, file, removeFile
    } = useContext(WarehouseImportProductsContext) as WarehouseImportProductsContextType;

    const onUploadFormLocal = async () => {
        const select_file_case = new SelectFileCase("file", false, ".xls, .xlsx");
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        readFile(files[0])
    }

    return (
        <div className="w-full flex flex-row items-start justify-between px-3 py-[10px] border-b border-gray-100">
            <div className="flex flex-col">
                <div className="flex flex-row items-center space-x-2">
                    <span className="text-gray-900">{t('upload_file_products')}:</span>
                    <button className="flex flex-row items-center space-x-1"
                        onClick={onUploadFormLocal}
                    >
                        {!file &&
                            <IconBase icon="add-outline" size={12} color={Colors.blue[400]} />
                        }
                        <span className="text-lxs text-blue-400">{!file ? t('upload') : t('upload_file_other')}</span>
                    </button>
                    <button className="flex flex-row items-center space-x-1 pl-1">
                        <span className="text-lxs text-blue-400">(</span>
                        <IconBase icon="printer-outline" size={12} color={Colors.blue[400]} />
                        <span className="text-lxs text-blue-400">{t('print_check_sheet')}</span>
                        <span className="text-lxs text-blue-400">)</span>
                    </button>
                </div>
                {file &&
                    <div className="flex flex-row items-center space-x-2 mt-[6px]">
                        <span className="text-blue-400">&bull;</span>
                        <span className="text-blue-400 text-lmd">{file.name}</span>
                        <button className="pr-[5px]"
                            onClick={removeFile}
                        >
                            <IconBase icon="delete-outline" size={16} color={Colors.gray[400]} />
                        </button>
                        <button className="flex flex-row items-center space-x-1 px-2 py-[2px] rounded-full border border-green-300"
                            onClick={() => onCloseModal(true)}
                        >
                            <IconBase icon="change-outline" size={12} color={Colors.green[500]} />
                            <span className="text-lsm text-green-500">{t('update_result_check_product')}</span>
                        </button>
                    </div>
                }
            </div>
            <Modal
                closable={false}
                open={closeModal}
                footer={null}
                onCancel={() => {
                    onCloseModal(false);
                }}
                className='ant-sync-check-products'
            >
                <ModalSyncCheckProducts
                    onCloseModal={(value) => onCloseModal(value)}
                />
            </Modal>
        </div>
    );
})