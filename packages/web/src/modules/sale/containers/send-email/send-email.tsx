import { Tabs } from 'antd';
import classNames from 'classnames';
import { ContactsContext, ContactsContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import './style.css';
import { TabSendEmailContainer } from './tab-send-email';
export const SendEmailContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'template_email' });
    const { openEmail, setIsOpenEmail } = useContext(ContactsContext) as ContactsContextType;
    const [indexTab, setActiveIndex] = useState(1)
    const dataTab = [
        {
            key: 1,
            label: t("send_email"),
            icon: 'mail-outline'
        },
        {
            key: 2,
            label: t('send_sms'),
            icon: 'sms-outline'
        },

    ]
    const renderTab = (id) => {
        switch (id) {
            case 1:
                return <TabSendEmailContainer />
            case 2:
                return null;
            default:
                return null;
        }
    };
    return (
        <>
            <div className={`sticky border-t-2 border-gray-400 w-full h-[500px] flex flex-col bottom-0 right-0 left-0 ${openEmail ? 'animate-slideIn' : 'animate-slideOut'}`}>
                <div className=' w-full flex flex-row justify-between p-3 border-b'>
                    <span className='font-medium text-lg'></span>
                    <button onClick={() => setIsOpenEmail(false)} className=' text-blue-400 font-normal text-md'>
                        <IconBase icon='close-outline' size='20px' />
                    </button>
                </div>

                <Tabs
                    activeKey={String(indexTab)}
                    hideAdd
                    style={{ minHeight: 0 }}
                    tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 32 }}
                    onChange={(index) => {
                        setActiveIndex(Number(index));
                    }}
                    moreIcon={false}
                    // destroyInactiveTabPane
                    tabBarGutter={0}
                >
                    {dataTab.map((item, index) =>
                        <Tabs.TabPane
                            tab={
                                <div className='flex flex-row items-center justify-center w-[160px] space-x-2'>
                                    <IconBase icon={item.icon} size='18px' color={indexTab === item.key ? Colors.blue[500] : Colors.black} />
                                    <span className={classNames('', { "text-blue-600": indexTab === item.key })}>{item.label}</span>
                                </div>
                            }
                            key={String(item.key)}
                        >
                            {renderTab(item.key as any)}
                        </Tabs.TabPane>
                    )}
                </Tabs>

            </div>
        </>

    )
})
