import { Modal, Tabs } from 'antd';
import classNames from 'classnames';
import { CreateExportWarehouseModel } from 'core-server';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, IconBase } from 'web-components';
import "./list-package-modal.css";
import { ListPackage } from './list-package-modal/list-package';
import { PacksInOrders } from './list-package-modal/packs-in-order';

interface IProps {
    isOpen?: boolean;
    detail?: CreateExportWarehouseModel;
    onClose: () => void;
}

export const ListPackageModal = observer(({ isOpen, onClose }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const placeholdersString = t("find_package_code");
    const [indexTab, setActiveIndex] = useState(0);
    const handleClose = () => {
        onClose();
    }

    const dataTab = [
        {
            key: 0,
            label: t('order'),
        },
        {
            key: 1,
            label: t('package'),
        },
    ]

    const renderTab = (key) => {
        switch (key) {
            case 0:
                return <PacksInOrders />
            case 1:
                return <ListPackage />
            default:
                return <div></div>
        }
    }


    return (
        <Modal className='ready-package-modal' footer={null} open={isOpen} width={900} onCancel={handleClose} closable={false}>
            {/* wrapper */}
            <div className='w-full'>
                {/* title */}
                <div className='w-full border-b-[1px] flex flex-row justify-between items-center p-4'>
                    <span className='text-llg font-medium'>{t("add_pack")}</span>
                    <button onClick={onClose}>
                        <IconBase icon='close-outline' size={16} />
                    </button>
                </div>
                <Tabs
                    hideAdd
                    tabBarStyle={{ marginBottom: '0' }}
                    activeKey={String(indexTab)}
                    onChange={(value) => setActiveIndex(Number(value))}
                >
                    {dataTab.map((item, index) =>
                        <Tabs.TabPane
                            tab={
                                <span className={classNames('font-medium text-llg px-3', { "text-blue-600": item.key === indexTab })}>{item.label}</span>
                            }
                            key={String(item.key)}
                        >
                            {renderTab(item.key)}
                        </Tabs.TabPane>
                    )}
                </Tabs>

                {/* footer */}
                <div className='w-full flex justify-end px-2 py-2 space-x-4'>
                    <ButtonBase
                        onClick={onClose}
                        label={t('button_cancel') || ''}
                        size='xs'
                    />
                    <ButtonBase
                        label={t('button_confirm') || ''}
                        size='xs'
                        template='ActionBlue'
                        iconLeft='save'
                    />
                </div>
            </div>
        </Modal>
    );
});

