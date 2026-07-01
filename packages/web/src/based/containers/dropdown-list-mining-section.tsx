import { Dropdown } from "antd";
import classNames from "classnames";
import { PropsMiningSectionTimeModel } from "core-model";
import { cacheService } from "core-service";
import moment from "moment";
import { useTranslation } from "react-i18next";


interface IProps {
  data: PropsMiningSectionTimeModel[];
  key?: number;
}
export const DropdownListMiningSection = ({ data, key }: IProps) => {
  const [t, i18n, ready] = useTranslation('common')
  let { users } = cacheService

  return (
    <Dropdown
      key={key}
      trigger={["hover"]}
      placement='bottomLeft'
      dropdownRender={() =>
        <div className="flex flex-col justify-between w-[307px] max-h-[192px] overflow-y-auto bg-white shadow-[0_4px_16px_rgba(0,0,0,0.15)] items-center px-3 py-1.5 rounded-[4px] text-lmd text-gray-700">
          {data.map((item, index) => (
            <div key={index} className={classNames("flex-none py-1.5 h-9 w-full flex items-center justify-between",
              { "border-b border-gray-100": index < data.length - 1 }
            )}>
              <span className="w-[50px] flex-none text-lmd font-medium">{`${t('section')} ${index + 1}`}</span>
              <div className="w-1/2 flex justify-end text-lxs text-gray-500">{t('start')}: {item.start_date? moment(item.start_date).format("DD/MM/YYYY"): t("no_data")}</div>
              <div className="w-1/2 flex justify-end text-lxs text-gray-500">{t('end')}: {item.end_date? moment(item.end_date).format("DD/MM/YYYY"): t("no_data")}</div>
            </div>
          ))}
        </div>
      }

    >
      <span className="hover:text-blue-400 cursor-pointer">{data.length} {t('mining_session')}</span>
    </Dropdown>
  )

}
