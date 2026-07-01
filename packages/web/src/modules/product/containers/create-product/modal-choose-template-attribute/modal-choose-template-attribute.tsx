import { Tabs } from "antd";
import classNames from "classnames";
import { useCreateProductContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ItemProductAttribute } from "src/modules/product/components/create-product/item-product-attribute";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, Toast } from "web-components";
import { ItemSelectCategoryList } from "./item-select-category-list";
import { ItemSelectTemplateList } from "./item-select-template-list";

interface IProps {
    onCloseModal: (value: boolean) => void;
}

export const ModalChooseTemplateAttribute = observer(({ onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'modal_template_attribute' });
    const { data } = useCreateProductContext();
    const [showLeft, setShowLeft] = useState<boolean>(true);
    const [template, setTemplate] = useState<any>();

    const onClose = () => {
        setTemplate({
            ...data.attribute_set,
            attributes: data.attributes,
        })
        onCloseModal(false);
    }

    const onSubmit = () => {
        if (template) {
            data.attributes = template.attributes;
            data.attribute_set = {
                name: template.name,
                id: template.id,
            }
            onCloseModal(false);
        } else {
            Toast('Mẫu không hợp lệ', "error");
        }
    }

    const dataTab = [
        {
            key: 1,
            label: t('category'),
            icon: "tag-outline",
        },
        {
            key: 2,
            label: t('template'),
            icon: "bulletedlist-outline",
        }
    ]

    const renderTab = (id) => {
        switch (id) {
            case 1:
                return <ItemSelectCategoryList />;
            case 2:
                return <ItemSelectTemplateList onSelected={setTemplate} template={template} />;
            default:
                return null;
        }
    };

    console.log('template', template)
    return (
        <div className='flex flex-col justify-between'>
            <div className='flex-none h-[44px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('title')}</span>
                    <button onClick={onClose}
                    >
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='flex-none w-full'>
                <div className="w-full flex flex-row">
                    {showLeft &&
                        <div className="w-2/5">
                            <div className="w-full relative h-8 pr-3 bg-blue-50">
                                <Tabs
                                    hideAdd
                                    tabBarStyle={{ marginBottom: '0' }}
                                >
                                    {dataTab.map((item, index) =>
                                        <Tabs.TabPane
                                            tab={
                                                <div className="flex flex-row space-x-1 items-center text-blue-600 px-4">
                                                    <IconBase icon={item.icon} size={16} color={'currentColor'} />
                                                    <span>{item.label}</span>
                                                </div>
                                            }
                                            key={index}
                                        >
                                            {renderTab(item.key)}
                                        </Tabs.TabPane>
                                    )}
                                </Tabs>
                                <button className="absolute right-1 top-1" onClick={() => setShowLeft(false)}>
                                    <IconBase icon="arrowleftdouble-outline" size={16} color={Colors.blue[600]} />
                                </button>
                            </div>
                        </div>
                    }
                    <div className={classNames("border-l border-gray-100",
                        { ' w-3/5': showLeft },
                        { ' w-full': !showLeft },
                    )}>
                        <div className="w-full h-8 px-3 flex flex-row items-center space-x-2 bg-blue-50">
                            {!showLeft &&
                                <button className="" onClick={() => setShowLeft(true)}>
                                    <IconBase icon="arrowrightdouble-outline" size={16} color={Colors.blue[600]} />
                                </button>
                            }
                            <span className="font-medium text-lmd text-black">{t('label1')}</span>
                        </div>
                        <div className="w-full px-3 py-3">
                            <span className="text-lmd text-black">{t('name_template')}</span>
                        </div>
                        <div className={classNames("h-[300px] px-3 overflow-auto",
                            { ' w-[530px]': showLeft },
                            { ' w-full': !showLeft },
                        )}>
                            <div className="w-[850px] flex flex-wrap space-y-1 px-4">
                                {template?.attributes?.map((item, i) =>
                                    <ItemProductAttribute key={i} item={item} disabled={true} />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex-none h-[52px] w-full px-4 flex flex-row space-x-2 items-center justify-end border-t-[1px] border-gray-100'>
                <ButtonBase label={t('cancel') || ''} size='xs'
                    onClick={onClose}
                />
                <ButtonBase
                    template='ActionBlueOutline'
                    size='xs'
                    label={t('use') || ''}
                    onClick={onSubmit}
                />
            </div>
        </div>
    );
})