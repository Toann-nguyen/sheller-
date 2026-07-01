import { Tabs } from 'antd';
import { ContactModel } from 'core-model';
import { ContactDetailProvider, ContactsContextType, useActionCall, useCallDataHook } from "core-modules";
import { observer } from "mobx-react";
import { startTransition, useContext, useEffect } from "react";
import { useTranslation } from 'react-i18next';
import { useWindowSize } from 'web-common';
import { Toast } from 'web-components';
import { useStores } from 'web-store';
import { ContactTabCustom } from '../../components/contact-tab';
import { DetailContactContainer } from './detail-contact-container';
interface IProps {
    context: any
}

export const CareContactLayoutContainer = observer((props: IProps) => {

    const [t] = useTranslation('call');
    const { uiStore } = useStores();
    const [width, height] = useWindowSize();
    const { setListenerActiveTab } = useActionCall()
    const { toContact } = useCallDataHook()
    const { onRemoveItemView, isShowFilter, dataView, setActiveTab, activeTab, } = useContext(props.context) as ContactsContextType;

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
            >
                {dataView.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <ContactTabCustom item={item} activeTab={activeTab!} />
                        }
                        key={String(item.id)}>
                        <ContactDetailProvider id={String(item.id)} type='CONTACT'>
                            <DetailContactContainer context={props.context} />
                        </ContactDetailProvider>
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    );
})
