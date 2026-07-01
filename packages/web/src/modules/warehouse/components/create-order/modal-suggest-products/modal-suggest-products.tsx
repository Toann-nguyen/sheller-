import { Tabs } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import { TabEditQtyProduct } from "../tab-select-products/tab-edit-qty-product";
import { TabProductLack } from "../tab-select-products/tab-product-lack";
import { TabProductRequest } from "../tab-select-products/tab-product-request";
import { TabProductVendor } from "../tab-select-products/tab-product-vendor";

interface IProps {
    onCloseModal: (value: boolean) => void;
}

export const ModalSuggestProducts = observer(({onCloseModal}: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_order' });

    const dataTab = [
        {
            key: 1,
            label: t('modal_suggest_tab1'),
        },
        {
            key: 2,
            label: t('modal_suggest_tab2'),
        },
        {
            key: 3,
            label: t('modal_suggest_tab3'),
        },
        {
            key: 4,
            label: t('modal_suggest_tab4'),
        },
    ]

    const renderTab = (id) => {
        switch (id) {
            case 1:
                return <TabProductLack />;
            case 2:
                return <TabProductRequest/>;
            case 3:
                return <TabProductVendor/>;
            case 4:
                return <TabEditQtyProduct />;
            default:
                return null;
        }
    };
    
    return (
        <div className="flex flex-col justify-between">
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('title_modal_purchase')}</span>
                    <button onClick={() => { onCloseModal(false) }}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='flex-none h-[436px] w-full'>
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: '0' }}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <span className={classNames('font-medium text-llg px-4', { "text-green-500": item.key === 4 })}>
                                {item.label}
                                </span>
                        }
                        key={String(item.key)}
                    >
                        {renderTab(item.key)}
                    </Tabs.TabPane>
                )}
            </Tabs>
            </div>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase label={t('button_cancel') || ''} size='xs' onClick={() => onCloseModal(false)} />
                    <ButtonBase
                        template='ActionBlueOutline'
                        size='xs'
                        label={t('confirm') || ''}
                        onClick={() => onCloseModal(false)}
                    />
                </div>
            </div>
        </div>
    );
})