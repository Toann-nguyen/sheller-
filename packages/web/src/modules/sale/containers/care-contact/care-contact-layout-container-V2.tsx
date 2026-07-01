import { mdiArrowTopRightThin } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Tabs, Tooltip } from 'antd';
import classNames from 'classnames';
import { ContactModel } from 'core-model';
import { ContactDetailProvider, ContactsContextType, useActionCall, useCallDataHook } from "core-modules";
import { observer } from "mobx-react";
import { startTransition, useContext, useEffect } from "react";
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useWindowSize } from 'web-common';
import { ButtonIcon, IconBase, Toast } from 'web-components';
import { useStores } from 'web-store';
import { DetailContactContainer } from './detail-contact-container';
import "./style/dataview-tab.css";
interface IProps {
    context: any
}

export const CareContactLayoutContainerV2 = observer((props: IProps) => {

    const [t] = useTranslation('call');
    const { uiStore } = useStores();
    const [width, height] = useWindowSize();
    const { setListenerActiveTab } = useActionCall()
    const { toContact } = useCallDataHook()
    const navigator = useNavigate();
    const { onRemoveItemView, isShowFilter, dataView, setActiveTab, activeTab, setDataView } = useContext(props.context) as ContactsContextType;

    const onEdit = (targetKey, action: 'add' | 'remove') => {
        if (action === 'add') {

        } else {
            startTransition(() => {
                let indexRemove = dataView.findIndex(x => String(x.id) === String(targetKey))
                let itemRemove: ContactModel | undefined = dataView.find(x => String(x.id) === String(targetKey))
                if (itemRemove) {
                    if (toContact?.id === itemRemove.id) {
                        Toast(t('close_error_in_calling'), "error")
                        return;
                    }
                    onRemoveItemView(itemRemove);
                }
                setTimeout(() => {
                    let temps = dataView.filter(x => String(x.id) !== String(targetKey))
                    if (temps.length > 0)
                        if (temps[indexRemove] !== undefined)
                            setActiveTab(String(temps[indexRemove].id))
                        else {
                            setActiveTab(String(temps[indexRemove - 1].id))
                        }
                    else {
                        setActiveTab(undefined)
                    }
                }, 0)
            })
        }
    };

    useEffect(() => {
        setListenerActiveTab(onActiveTab);
    }, [])

    const onActiveTab = (activeKey) => {
        startTransition(() => {
            setActiveTab(activeKey)
        })
    }

    useEffect(() => {
        if (dataView.length > 0) {
            uiStore.showMenu = false;
            uiStore.pinMenu = false;
        }
    }, [dataView])

    let maxWidth = width - 440 - 64;
    if (isShowFilter) {
        maxWidth = maxWidth - 300;
    }

    const onCloseAllTab = () => {
        startTransition(() => {
            let lstTemp = dataView.filter(x => String(x.id) === String(toContact?.id))
            setDataView(lstTemp)
            setActiveTab(undefined)
        })
    }

    const onNextTab = () => {
        let index = dataView.findIndex(x => String(x.id) === activeTab)
        if (index < dataView.length - 1) {
            setActiveTab(String(dataView[index + 1].id))
        }
    }

    const onPrevTab = () => {
        let index = dataView.findIndex(x => String(x.id) === activeTab)
        if (index > 0) {
            setActiveTab(String(dataView[index - 1].id))
        }
    }


    return (
        <div

            className='w-full h-full flex flex-col border-l'>
            <Tabs
                type="editable-card"
                onEdit={onEdit}
                hideAdd
                style={{ maxWidth: maxWidth }}
                activeKey={activeTab}
                onChange={(activeKey) => setActiveTab(String(activeKey))}
                tabBarStyle={{ margin: 0, height: 32 }}
                className="custom-tabs" // Apply custom class here
                renderTabBar={(props, DefaultTabBar) => (
                    <div
                        className='flex flex-row items-center border-b border-gray-100 '>
                        <div className='h-[40px] flex flex-row w-full'>
                            <div data-overlayscrollbars-initialize className='flex flex-row w-full'>
                                {dataView.length > 0 && dataView.map((item, index) =>
                                    <div
                                        key={index}
                                        onClick={() => {
                                            setActiveTab(String(item.id))
                                        }}
                                        className={classNames(
                                            'cursor-pointer flex-none  flex flex-row items-center space-x-1 group2 h-[40px] px-2 border-r border-gray-200',
                                            { 'bg-gray-50': String(item.id) !== activeTab },
                                            { 'bg-blue-50': String(item.id) === activeTab }
                                        )}>
                                        <span className={classNames('text-lmd text-gray-700 w-full line-clamp-1', { "font-medium": String(item.id) === activeTab })}>{item.fullname}</span>
                                        <button className='group2-hover:visible invisible'
                                            onClick={(e) => {
                                                window.open(`/sale/contacts/${item.id}`, '_blank')
                                                e.stopPropagation();
                                            }}
                                        >
                                            <Tooltip title={t("view_detail")}>
                                                <Icon path={mdiArrowTopRightThin} size={"16px"} />
                                            </Tooltip>

                                        </button>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onEdit(String(item.id), 'remove')
                                            }}
                                        >
                                            <IconBase icon='close-outline' size={16} />
                                        </button>
                                    </div>
                                )}
                            </div>
                            <div className=' items-center justify-end flex w-[200px]'>
                                <Tooltip title={t("clear_all")}>
                                    <span>
                                        <ButtonIcon
                                            onClick={() => {
                                                onCloseAllTab()
                                            }}
                                            icon='close-outline'
                                            color='gray'
                                            className='cursor-pointer'
                                        />
                                    </span>
                                </Tooltip>
                                <Tooltip title={t("back")}>
                                    <span>
                                        <ButtonIcon
                                            onClick={() => {
                                                onPrevTab()
                                            }}
                                            icon='arrowleftdouble-outline'
                                            color='gray'
                                            className='cursor-pointer'
                                        />
                                    </span>
                                </Tooltip>
                                <Tooltip title={t("next")}>
                                    <span>
                                        <ButtonIcon
                                            onClick={() => {
                                                onNextTab()
                                            }}
                                            icon='arrowrightdouble-outline'
                                            color='gray'
                                            className='cursor-pointer'
                                        />
                                    </span>
                                </Tooltip>
                            </div>
                        </div>
                    </div>
                )
                }
            >
                {dataView.map((item, index) =>
                    <Tabs.TabPane
                        style={{ padding: 0 }}
                        closable={false}

                        key={String(item.id)}>
                        <ContactDetailProvider id={String(item.id)} type='CONTACT'>
                            <DetailContactContainer context={props.context} />
                        </ContactDetailProvider>
                    </Tabs.TabPane>
                )
                }
            </Tabs >
        </div >
    );
})


