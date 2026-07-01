import { Tabs } from "antd";
import classNames from "classnames";
import { TRANSFER_TYPE } from "core-model";
import { useCreateTrasferContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { ListPackageTransfer } from "../list-item-transfer/list-package-transfer";
import { ListProductTransfer } from "../list-item-transfer/list-product";
import { UploadDocuments } from "./upload-documents";

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const TabTranferContainer = observer((props: IProps) => {
    const { data } = useCreateTrasferContext();
    const [t, i18n, ready] = useTranslation('transfer', { keyPrefix: 'create_transfer' });
    const [indexTab, setActiveIndex] = useState(1)

    const dataTab = [
        {
            key: 1,
            label: t("product"),
        },
        {
            key: 2,
            label: t('documents'),
        },
    ]

    const renderListItem = () => {

        if (!data.reason_type)
            return <div className="w-full h-full text-gray-500 flex flex-col justify-center items-center py-10">
                <IconBase icon="product-outline" size={40} color="currentColor" />
                <span>{t("emty_product")}</span>
            </div>
        if (data.reason_type == TRANSFER_TYPE.PRODUCT)
            return <ListProductTransfer />
        if (data.reason_type == TRANSFER_TYPE.PACKAGE)
            return <ListPackageTransfer />
        return null;
    }

    const renderTab = (id) => {
        switch (id) {
            case 1:
                return renderListItem()
            case 2:
                return <UploadDocuments />
            default:
                return null;
        }
    };

    return (
        <div className="min-h-[200px] w-full relative">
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
        </div>
    );
})