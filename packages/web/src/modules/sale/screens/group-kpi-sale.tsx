import { StatusSortrOrderProcess } from "core-assets";
import { GroupKPISaleModel } from "core-model";
import { CreateGroupKPISaleProvider, GroupKPISalesContext, GroupKPISalesContextType, GroupKPISalesProvider } from "core-modules";
import { observer } from 'mobx-react';
import { useContext, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ListAdvanceSort2 } from "../components/group-kpi-sale/advance-grou-kpi-sale";
import { GroupKPISaleFilterDefault } from "../components/group-kpi-sale/filter-default-group-sale";
import { HeaderGroupKPISale } from "../components/group-kpi-sale/header-group-kpi-sale";
import { ItemGroupKPISale } from "../components/group-kpi-sale/item-group-kpi-sale";
import { CreateGroupKPISaleContainer } from "../containers/group-kpi-sale/create-group-kpi-sale-container";

interface IProps {
}

export const GroupKPISaleScreen = observer(({ }: IProps) => {


    return (
        <div className="w-full h-full">
            <GroupKPISalesProvider>
                <GroupKPISaleContainer />
            </GroupKPISalesProvider>
        </div>
    );
})
const GroupKPISaleContainer = observer(() => {
    const [t] = useTranslation("kpi", { keyPrefix: "group_sale" });
    const { setData, data } = useContext(GroupKPISalesContext) as GroupKPISalesContextType;
    const dataSort = [
        {
            key: '-' + StatusSortrOrderProcess.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortrOrderProcess.created_at,
            label: t('created_at_old') || ''
        },
    ];

    useEffect(() => {
        if (data.findIndex(x => x.id === undefined) === -1) {
            let model: GroupKPISaleModel = {
                id: undefined,
                name: t('group_unkown')!,
                kpi_sale_id: undefined,
            }
            setData([model, ...data])
        }
    }, [data])

    return <BaseList2<GroupKPISaleModel, GroupKPISalesContextType>
        // filter={<ShippingFilterContainer />}
        filterDefault={<GroupKPISaleFilterDefault />}
        // header={<ShippingHeaderContainer context={ShippingContext} />}
        advanceHeader={<ListAdvanceSort2 dataSort={dataSort} />}
        header={<HeaderGroupKPISale context={GroupKPISalesContext} />}
        create={
            <CreateGroupKPISaleProvider context={GroupKPISalesContext}>
                <CreateGroupKPISaleContainer context={GroupKPISalesContext} />
            </CreateGroupKPISaleProvider>
        }
        renderItem={(item, index) => <ItemGroupKPISale item={item} key={index} context={GroupKPISalesContext} />}
        context={GroupKPISalesContext}
        label={t("title")!}
        dataSort={dataSort}
    />
})