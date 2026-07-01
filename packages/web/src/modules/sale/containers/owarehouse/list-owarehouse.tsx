import { Modal } from "antd";
import classNames from "classnames";
import { useWarehouseContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, IconBase } from "web-components";
import { ModalAddWarehouse } from "../modal-add-warehouse/modal-add-warehouse";

interface IProps {
    onFilter: (item) => void;
    activeId?: string;
}

export const ListOwarehouse = observer(({ onFilter, activeId }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'warehouse_dropdown' });
    const { listWarehouseContext } = useWarehouseContext();
    const [addWarehouse, setAdd] = useState<boolean>();
    return <div className="bg-white shadow-2xl w-[360px] h-[438px] rounded-lg flex flex-col">
        <div className='flex flex-row items-center justify-between mb-3 pl-3 pr-1 pt-1'>
            <span className='text-llg font-medium pt-2'>{t('select_warehouse')}</span>
            <ButtonIcon icon='add-outline' size='small' onClick={() => {
                setAdd(true)
            }} />
        </div>
        <div className='w-full px-3 mb-3'>
            <div className='w-full flex flex-row items-center space-x-2 px-3 py-[10px] border-[1px] border-gray-100 rounded h-9'>
                <IconBase icon='search-outline' color={Colors.black} size={16} />
                <input
                    placeholder={t("search") || ""}
                    className='focus:outline-none focus:ring-2 w-full focus:ring-transparent  flex  hover:none'
                />
            </div>
        </div>
        <div className="overflow-y-auto flex flex-col">
            {listWarehouseContext?.data.map((item, index) => (
                <button key={index}
                    onClick={(e) => {
                        onFilter(item)
                        e.preventDefault();
                    }}
                    className={classNames('flex flex-row items-center space-x-[6px] flex-none px-3 h-9 hover:bg-gray-50 w-full',
                        { "bg-blue-100": String(activeId) === String(item.id) || (activeId === undefined && item.id === null) }
                    )}>
                    <IconBase icon={item.id === null ? 'contactstore-outline' : "database"} color={Colors.gray[900]} size={20} />
                    <span className='text-gray-900 text-lmd'>{item.name}</span>
                </button>
            ))}
        </div>
        {addWarehouse && (
            <Modal
                closable={false}
                open={addWarehouse !== undefined}
                style={{ height: 564 }}
                zIndex={9999}
                footer={null}
                onCancel={() => {
                    setAdd(undefined);
                }}
                className='ant-warehouse'
            >
                <ModalAddWarehouse onCloseModal={setAdd} />
            </Modal>
        )}
    </div>
})