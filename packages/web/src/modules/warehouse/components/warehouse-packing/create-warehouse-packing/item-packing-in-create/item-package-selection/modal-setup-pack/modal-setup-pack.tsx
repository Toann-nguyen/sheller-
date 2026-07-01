import { Modal, Tabs } from 'antd';
import classNames from 'classnames';
import { useCreatePackingWarehousesContext } from 'core-modules';
import { PackingOrderExtends, PackingPackageModel } from 'core-server';
import { observer } from 'mobx-react';
import { forwardRef, useCallback, useImperativeHandle, useState } from 'react';
import Barcode from 'react-barcode';
import { useTranslation } from 'react-i18next';
import { ButtonBase, IconBase } from 'web-components';
import { ListPackOther } from './list-pack-other';
import { ListProductInPackage } from './list-product-in-package';
import { ListProductNoPackage } from './list-product-no-package';
import "./modal-setup-pack.css";
import { SetupConfigPack } from './setup-config-pack';

let actionCallback: () => boolean;
interface IProps {
    packItem: PackingPackageModel;
    item: PackingOrderExtends
}

export const SetupPackageModal = observer(forwardRef(({ packItem, item }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const [indexTab, setActiveIndex] = useState(0);
    const [isOpen, setOpen] = useState<boolean>(false);
    const [isOpenSetupConfig, setOpenSetupConfig] = useState<boolean>(false)
    const { data } = useCreatePackingWarehousesContext();
    let pack = data.data_package.find(x => x.code == packItem.code)
    const setActionCallback = useCallback((value) => {
        actionCallback = value;
    }, []);

    useImperativeHandle(ref, () => ({
        open,
        close,
    }))

    const open = () => {
        setOpen(true)
    }

    const close = () => {
        setOpen(false)
    }

    const dataTab = [
        {
            key: 0,
            label: t('in_pack'),
        },
        {
            key: 1,
            label: t('not_pack'),
        },
        {
            key: 2,
            label: t('pack_other'),
        },
    ]

    const renderTab = (key) => {
        switch (key) {
            case 0:
                return <ListProductInPackage pack={pack!} setActionCallBack={setActionCallback} />;
            case 1:
                return <ListProductNoPackage item={item} pack={pack!} />;
            case 2:
                return <ListPackOther item={item} pack={pack!} />;

            default:
                return null;
        }
    }

    const onUpdatePack = () => {
        actionCallback();
        close();
    }

    if (!isOpen) return;

    console.log('pack', pack)

    return (
        <Modal className='modal-setup-pack' footer={null} open={isOpen} width={900} onCancel={close} closable={false}>
            {/* wrapper */}
            <div className='w-full'>
                {/* title */}
                <div className='w-full border-b-[1px] flex flex-row justify-between items-center pr-3 py-1'>
                    <div className='flex flex-row items-center'>
                        <Barcode value={pack?.code!} displayValue={false} width={1} height={32} />
                        <div className='flex flex-col'>
                            <span className='text-llg font-medium'>{pack?.code}</span>
                            <span className='text-xs text-gray-700'>{t("order")}: {item.code}</span>
                        </div>
                    </div>
                    {!isOpenSetupConfig &&
                        <>
                            {pack?.config?.id_template ?
                                <div className='flex flex-row items-center space-x-2 px-2 py-1 bg-gray-50'>
                                    <IconBase icon='product-outline' size={30} />
                                    <div className='flex flex-col'>
                                        <span className="line-clamp-1 text-xs">{pack.config.name}</span>
                                        <span className="text-gray-700 text-sm">{pack.config?.specifications?.name}, {pack.config?.material?.name}</span>
                                        <span className='text-gray-700 text-sm'>{pack.config.long}x{pack.config.width}x{pack.config.height} (mm)</span>
                                    </div>
                                    <button onClick={() => setOpenSetupConfig(true)}>
                                        <span className='text-blue-400 underline'>{t("settings")}</span>
                                    </button>
                                </div>
                                :
                                <button onClick={() => setOpenSetupConfig(!isOpenSetupConfig)}>
                                    <span className='text-blue-400 underline'>{t("not_setup_sample_pack")}</span>
                                </button>
                            }
                        </>
                    }
                    <button onClick={close}>
                        <IconBase icon='close-outline' size={16} />
                    </button>
                </div>
                {isOpenSetupConfig &&
                    <SetupConfigPack packConfig={pack!} onClose={() => setOpenSetupConfig(false)} />
                }
                <Tabs
                    hideAdd
                    tabBarStyle={{ marginBottom: '0', height: 28 }}
                    activeKey={String(indexTab)}
                    onChange={(value) => setActiveIndex(Number(value))}
                    tabBarGutter={0}
                    style={{ height: 500 }}
                >
                    {dataTab.map((item, index) =>
                        <Tabs.TabPane
                            tab={
                                <span className={classNames('font-medium  px-3 py-0', { "text-blue-600": item.key === indexTab })}>{item.label}</span>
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
                        onClick={close}
                        label={t('close') || ''}
                        size='xs'
                        template='ActionBaseBorder'
                    />
                    <ButtonBase
                        onClick={onUpdatePack}
                        label={t('done') || ''}
                        size='xs'
                        template='ActionBlue'
                        iconLeft='save'
                    />
                </div>
            </div>
        </Modal >
    );
}));

