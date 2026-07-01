import classNames from "classnames";
import { StatusSortBill } from "core-assets";
import { ProjectRealEstateModel } from "core-model";
import { ProjectRealEstateContext, ProjectRealEstateFilterType, ProjectRealEstateProvider, useProjectRealEstateContext } from "core-modules";
import { PROJECT_REAL_ESTATE_STATUS } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { ListAdvanceSort2 } from "src/based/components/list/list-advance-sort-2";
import { BaseListGrid2 } from "src/based/containers/base-list-grid-2";
import { ApprovalProjectItemGrid } from "src/modules/real-estate/components/approval-project/approval-project-item-grid";
import { ApprovalProjectItemList } from "src/modules/real-estate/components/approval-project/approval-project-item-list";
import { ProjectFilterToobarCustom } from "src/modules/real-estate/components/project-real-estate/filter-toolbar-custom";
import { ApprovalProjectDetailContainer } from "src/modules/real-estate/containers/approval-project/approval-project-detail-container";
import { FilterDefaultProjectRealEstate } from "src/modules/real-estate/containers/project-real-estate/filter-default-project";
import { Colors } from "web-assets";
import { IconBase, ListEmpty } from "web-components";

interface IProps {
  tab: PROJECT_REAL_ESTATE_STATUS;
}

export const ListApprovalProjectContainer = observer(({ tab }: IProps) => {
  return (
    <ProjectRealEstateProvider status={tab}>
      <ApprovalProjectContainer />
    </ProjectRealEstateProvider>
  )
})

const ApprovalProjectContainer = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const { itemView, setItemView } = useProjectRealEstateContext();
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
      <ListAdvanceSort2 context={ProjectRealEstateContext} dataSort={dataSort} />
      <FilterDefaultProjectRealEstate />
      <div className="min-h-0 flex flex-row w-full h-full">
        <div className={classNames("h-full", { "w-full": !itemView }, { "w-[440px]": itemView })}>
          <BaseListGrid2<ProjectRealEstateModel, ProjectRealEstateFilterType>
            filter={<div></div>}
            advanceHeader={<div></div>}
            header={null}
            renderItemList={(item, index) => <ApprovalProjectItemList item={item} itemView={itemView} setItemView={setItemView} />}
            renderItemGrid={(item, index) => <ApprovalProjectItemGrid key={index} item={item} />}
            context={ProjectRealEstateContext}
            label={t('project').toLocaleLowerCase()}
            dataSort={dataSort}
            filterToobarCustom={<ProjectFilterToobarCustom />}
            renderEmpty={
              <ListEmpty
                icon={<IconBase icon="building-outline" size={60} color={Colors.gray[500]} />}
                title={t('there_are_no_projects_yet')}
              />
            }
          />
        </div>
        {itemView &&
          // <CollapseExtend isOpen={!!(itemView?.id)}>
          <ApprovalProjectDetailContainer />
          // </CollapseExtend>
        }
      </div>
    </div>
  );
})
