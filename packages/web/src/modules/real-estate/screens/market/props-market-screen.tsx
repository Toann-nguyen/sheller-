import classNames from "classnames";
import { StatusSortBill } from "core-assets";
import { PropsMarketModel } from "core-model";
import { PropsMarketContext, PropsMarketFilterType, PropsMarketProvider, usePropsMarketContext } from "core-modules";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseListGrid2 } from "src/based/containers/base-list-grid-2";
import { HeaderPropsMarket } from "src/modules/real-estate/components/props-market/header-props-market";
import { PropsMarketFilterToolbarCustom } from "src/modules/real-estate/components/props-market/props-market-filter-toolbar-custom";
import { PropsMarketItemGrid } from "src/modules/real-estate/components/props-market/props-market-item-grid";
import { PropsMarketItemList } from "src/modules/real-estate/components/props-market/props-market-item-list";
import { FilterAdvancePropsMarketContainer } from "src/modules/real-estate/containers/props-market/filter-advance-props-market/filter-advance-props-market";
import { FilterDefaultPropsMarketContainer } from "src/modules/real-estate/containers/props-market/filter-default-props-market";
import { ListAdvanceSortCustom } from "src/modules/real-estate/containers/props-market/list-advance-sort-custom";

export const PropsMarketScreen = observer(() => {
  return (
    <PropsMarketProvider >
      <PropsMarketContainer />
    </PropsMarketProvider>
  )
})

const PropsMarketContainer = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const { isShowFilterSidebar, setShowFilterSidebar } = usePropsMarketContext()
  const dataSort = [
    {
      key: '-' + StatusSortBill.created_at,
      label: t('price_low_to_hight') || ''
    },
    {
      key: '+' + StatusSortBill.created_at,
      label: t('price_hight_to_low') || ''
    },
  ];


  return (
    <div className="relative flex flex-col w-full h-full">

      <div className="min-h-0 flex flex-row w-full h-full">
        <div className={classNames("w-full")}>
          <BaseListGrid2<PropsMarketModel, PropsMarketFilterType>
            filter={<FilterAdvancePropsMarketContainer />}
            filterDefault={<FilterDefaultPropsMarketContainer />}
            advanceHeader={<ListAdvanceSortCustom context={PropsMarketContext} dataSort={dataSort} />}
            header={<HeaderPropsMarket />}
            renderItemList={(item, index) => <PropsMarketItemList item={item} />}
            renderItemGrid={(item, index) => <PropsMarketItemGrid key={index} item={item} />}
            context={PropsMarketContext}
            label={t('project').toLocaleLowerCase()}
            dataSort={dataSort}
            filterToobarCustom={<PropsMarketFilterToolbarCustom />}
            isShowFilterSidebar={isShowFilterSidebar}
          />
        </div>
      </div >
    </div >
  );
})
