import classNames from "classnames";
import { dataInvestmentGoalsProject } from "core-assets";
import { BillType } from "core-model";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const FilterDefaultPropsMarketContainer = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const [showAll, setAll] = useState(true);

  const dataFilter = [
    {
      id: BillType.NOT_YET_DONE,
      label: t('surveyed'),
      color: Colors.yellow[100],
      colorText: Colors.yellow[400],
    },
    {
      id: BillType.OVERDUE,
      label: t('not_surveyed_yet'),
      color: Colors.red[100],
      colorText: Colors.red[300],
    },
  ];

  // const onSelectStatus = (key) => {
  //   if (filter.type.includes(key)) {
  //     filter.type = filter.type.filter(x => x != key);
  //   } else {
  //     filter.type = [...filter.type, key];
  //   }
  //   onRefresh();
  // }


  // const onTriggerFilter = () => {
  //   onRefresh()
  // }

  return (
    <div className='text-lmd w-full h-10 flex-none border-y border-gray-100'>
      <div className="px-3 w-full h-full flex items-center">
        <div className="flex flex-row space-x-1 items-center text-gray-500 mr-2">
          <IconBase icon="diamond-outline" size={"12px"} color={Colors.gray[500]} />
          <span>{t("shape_type")}:</span>
        </div>
        <div className="flex items-center gap-2">
          {dataInvestmentGoalsProject.map(item => (
            <span
              className={classNames('text-lmd text-blue-600 bg-blue-50 py-1 px-2.5 rounded-[24px]')}
            >
              {t(item?.label)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
});
