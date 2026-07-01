import { Modal, Tabs } from "antd"
import classNames from "classnames"
import { useCreateAdvanceRefundMoneyContext } from "core-modules"
import { observer } from "mobx-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { TabAdvanceDetailCreateAdvanceMoney } from "./tab-advance-detail-create-advance-money"
import { TabAttachmentCreateAdvanceMoney } from "./tab-attachment-create-advance-money"
import { TabContentCreateAdvanceMoney } from "./tab-content-create-advance-money"
const {warning} = Modal

export const FooterContentCreateAdvanceRefundMoney = observer(() => {
    const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
    const { data } = useCreateAdvanceRefundMoneyContext();
    const [activeIndex, setActiveIndex] = useState(1);
    let dataTab = [
        {
            key: 1,
            label: t("content"),
        },
        {
            key: 2,
            label: t('detailed_advance'),
        },
        {
            key: 3,
            label: t('attachments'),
        }
    ]

    const onWarningContinueToUpload = () => {
        warning({
            title: t('warning'),
            content: t('warning_continue_to_upload_content'),
          });
    }

    const renderTab = (index: number) => {
        switch (index) {
            case 1:
                return <TabContentCreateAdvanceMoney />
            case 2:
                return <TabAdvanceDetailCreateAdvanceMoney />
            case 3:
                return <TabAttachmentCreateAdvanceMoney />
            default:
                return <TabContentCreateAdvanceMoney />
        }
    }

    return (
        <div>
            <Tabs
                hideAdd
                style={{ minHeight: '224px' }}
                tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
                // onChange={(index) => {
                //     setActiveIndex(Number(index));
                // }}
                renderTabBar={() =>
                    <div className="flex flex-row items-center border-b border-gray-100">
                        {dataTab.map((item, index) =>
                            <button
                                key={String(item.key)}
                                className={classNames("flex flex-col justify-center  items-center ", { "border-b border-blue-600": item.key === activeIndex })}
                                onClick={(e) => {
                                    if(item.key == 3) {
                                        if(!data.id) {
                                            return onWarningContinueToUpload()
                                        }
                                    }
                                    setActiveIndex(item.key)
                                    e.stopPropagation()
                                }}>
                                <div className={classNames(" space-y-3 px-3 py-2 flex flex-col justify-center  items-center  font-medium text-lmd", { "text-blue-600": item.key === activeIndex }, { "text-gray-500": item.key !== activeIndex })}>
                                    <span className="w-full  flex flex-col justify-center">{item.label}</span>
                                </div>
                            </button>
                        )}
                    </div>
                }
                activeKey={String(activeIndex)}
                moreIcon={false}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane tab={t('list')} key={String(item.key)}>
                        {renderTab(item.key)}

                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    )
})