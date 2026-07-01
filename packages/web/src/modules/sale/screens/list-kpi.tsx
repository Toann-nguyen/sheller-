import { StatusSortrOrderProcess } from "core-assets";
import { OptionKPIModel } from "core-model";
import { CreateOptionKPIProvider, ListOptionKPIsContext, ListOptionKPIsContextType, ListOptionKPIsProvider } from "core-modules";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { OptionKPIFilterAdvance } from "../components/option-kpi/filter-advance-option-kpi";
import { OptionKPIFilterDefault } from "../components/option-kpi/filter-default-option-kpi";
import { HeaderOptionKPI } from "../components/option-kpi/header-option-kpi";
import { ItemOptionKPI } from "../components/option-kpi/item-option-kpi";
import { CreateOptionKPIContainer } from "../containers/option-kpi/create-option-kpi-container";

interface IProps {
}

export const ListKPIScreen = observer(({ }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "option_kpi" });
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
            <ListOptionKPIsProvider>
                <BaseList2<OptionKPIModel, ListOptionKPIsContextType>
                    filter={<OptionKPIFilterAdvance />}
                    filterDefault={<OptionKPIFilterDefault />}
                    // header={<ShippingHeaderContainer context={ShippingContext} />}
                    header={<HeaderOptionKPI context={ListOptionKPIsContext} />}
                    create={<CreateOptionKPIProvider context={ListOptionKPIsContext}>
                        <CreateOptionKPIContainer context={ListOptionKPIsContext} />
                    </CreateOptionKPIProvider>
                    }
                    renderItem={(item, index) => <ItemOptionKPI item={item} key={index} context={ListOptionKPIsContext} />}
                    context={ListOptionKPIsContext}
                    label={"KPI"}
                    dataSort={dataSort}
                />
            </ListOptionKPIsProvider>
        </div>
    );
})
