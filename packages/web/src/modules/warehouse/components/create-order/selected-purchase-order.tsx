import { Modal } from "antd";
import classNames from "classnames";
import { INVENTORY_IMPORT_STATUS, ImportWarehouseModel } from "core-model";
import { useCreateOrderWarehouseContext } from "core-modules";
import { ORDER_WAREHOUSE_STATUS } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalSelectImportBillAlreadyRefference } from "./modal-import-reference/modal-purchase-order";
import "./modal-import-reference/modal-purchase-order.css";

export const SeletedPurchaseOrder = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_order' });
    const [closeModal, onCloseModal] = useState<boolean>(false)
    const { data } = useCreateOrderWarehouseContext();

    const onSelect = (values: ImportWarehouseModel[]) => {
        data.linked_inventory_import_lists = values
    }

    return (
        <div className="w-full flex flex-col px-3 py-3">
            <div className={classNames("w-full flex ",
                { ' flex-col': data?.linked_inventory_import_lists?.length === 0 },
                { ' flex-row space-x-2': data?.linked_inventory_import_lists?.length! > 0 }
            )}>
                <span className="font-medium text-gray-900">{t('desc1')}:</span>
                {data?.status < INVENTORY_IMPORT_STATUS.STATUS_FINISHED &&
                    <button className="text-blue-400 underline underline-offset-[3px] max-w-max"
                        onClick={() => onCloseModal(true)}
                    >
                        {t('choose_purchase_order')}
                    </button>
                }
            </div>
            {data?.linked_inventory_import_lists?.map((x, i) => (
                <div key={i} className="flex flex-row items-center space-x-2 px-2">
                    <span className="">&bull;</span>
                    <span className="text-blue-400 text-lmd">{x?.code}</span>
                    {x?.status_label &&
                        <span className="text-lmd"> - {x?.status_label}</span>
                    }
                    {data.status != ORDER_WAREHOUSE_STATUS.STATUS_FINISHED && <button
                        onClick={() => {
                            data.linked_inventory_import_lists = data.linked_inventory_import_lists?.filter(y => y != x)
                        }}
                    >
                        <IconBase
                            icon='delete-outline'
                            size="16"
                            color={Colors.gray[500]}
                        />
                    </button>}
                </div>
            ))}

            <Modal
                closable={false}
                open={closeModal}
                footer={null}
                onCancel={() => {
                    onCloseModal(false);
                }}
                className='ant-purchase-order'
            >
                <ModalSelectImportBillAlreadyRefference
                    onCloseModal={(value) => onCloseModal(value)}
                    onSelect={item => onSelect(item)}
                />
            </Modal>
        </div>
    );
}) 