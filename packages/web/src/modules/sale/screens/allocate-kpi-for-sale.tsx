import { StatusSortrOrderProcess } from "core-assets";
import { AllocateKPIModel } from "core-model";
import { AllocateKPIForSalesContext, AllocateKPIForSalesContextType, AllocateKPIForSalesProvider } from "core-modules";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ListToolbarCustom } from "../components/allocate-kpi/allocate-toolbar-custom";
import { AllocateKPIFilterDefault } from "../components/allocate-kpi/filter-default-allocate-kpi";
import { HeaderAllocateKPI } from "../components/allocate-kpi/header-allocate-kpi";
import { ItemAllocateKPI } from "../components/allocate-kpi/item-allocate-kpi";

interface IProps {
}

export const AllocateKPIForSaleScreen = observer(({ }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "allocate" });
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
    return (
        <div className="w-full h-full">
            <AllocateKPIForSalesProvider>
                <BaseList2<AllocateKPIModel, AllocateKPIForSalesContextType>
                    // filter={<ShippingFilterContainer />}
                    filterDefault={<AllocateKPIFilterDefault />}
                    // header={<ShippingHeaderContainer context={ShippingContext} />}
                    header={<HeaderAllocateKPI context={AllocateKPIForSalesContext} />}
                    filterToobarCustom={<ListToolbarCustom context={AllocateKPIForSalesContext}
                        label={t('staff') || ''}
                    />}
                    // create={<CreateShippingContainer context={ShippingContext} />}
                    renderItem={(item, index) => <ItemAllocateKPI item={item} key={index} context={AllocateKPIForSalesContext} />}
                    context={AllocateKPIForSalesContext}
                    label={t('staff') || ''}
                    dataSort={dataSort}
                />
            </AllocateKPIForSalesProvider>
        </div>
    );
})
