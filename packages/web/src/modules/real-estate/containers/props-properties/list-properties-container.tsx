import classNames from "classnames";
import { StatusSortBill } from "core-assets";
import { ProjectRealEstateModel } from "core-model";
import { PropsPropertiesContext, PropsPropertiesFilterType, PropsPropertiesProvider, usePropsPropertiesContext } from "core-modules";
import { PROPS_PROPERTIES_SCREEN } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { ListAdvanceSort2 } from "src/based/components/list/list-advance-sort-2";
import { BaseListGrid2 } from "src/based/containers/base-list-grid-2";
import { ProjectItemGridViewList } from "src/modules/real-estate/components/project-real-estate/project-item-grid-view-list";
import { ProjectRealEstateItemList } from "src/modules/real-estate/components/project-real-estate/project-item-list";
import { PropsPropertiesDetailContainer } from "src/modules/real-estate/containers/props-properties/props-properties-detail-container";
import { Colors } from "web-assets";
import { IconBase, ListEmpty } from "web-components";

interface IProps {
  tab: PROPS_PROPERTIES_SCREEN;
}

export const ListPropertiesContainer = observer(({ tab }: IProps) => {
  return (
    <PropsPropertiesProvider tab={tab}>
      <PropertiesContainer />
    </PropsPropertiesProvider>
  )
})

const PropertiesContainer = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const { itemView, setItemView } = usePropsPropertiesContext();
  const dataSort = [
    {
      key: '-' + StatusSortBill.created_at,
      label: t('last_update_new_to_old') || ''
    },
    {
      key: '+' + StatusSortBill.created_at,
      label: t('last_update_old_to_new') || ''
    },
  ];


  return (
    <div className="relative flex flex-col w-full h-full">
      <ListAdvanceSort2 context={PropsPropertiesContext} dataSort={dataSort} />
      {/* <FilterDefaultProjectRealEstate /> */}
      <div className="min-h-0 flex flex-row w-full h-full">
        <div className={classNames("h-full", { "w-full": !itemView }, { "w-[440px]": itemView })}>
          <BaseListGrid2<ProjectRealEstateModel, PropsPropertiesFilterType>
            filter={<div></div>}
            advanceHeader={<div></div>}
            header={null}
            renderItemList={(item, index) => <ProjectRealEstateItemList item={item} itemView={itemView} setItemView={setItemView} />}
            renderItemGrid={(item, index) => <ProjectItemGridViewList key={index} item={item} />}
            context={PropsPropertiesContext}
            label={t('properties').toLocaleLowerCase()}
            dataSort={dataSort}
            // filterToobarCustom={<ProjectFilterToobarCustom context={PropsPropertiesContext}/>}
            renderEmpty={
              <ListEmpty
                icon={<IconBase icon="pricing-outline" size={60} color={Colors.gray[500]} />}
                title={t('no_assets_yet')}
              />
            }
          />
        </div>
        {itemView &&
          // <CollapseExtend isOpen={!!(itemView?.id)}>
          <PropsPropertiesDetailContainer />
          // </CollapseExtend>
        }
      </div>
    </div>
  );
})
