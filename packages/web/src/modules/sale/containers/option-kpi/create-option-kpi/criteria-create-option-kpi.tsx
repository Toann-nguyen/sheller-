import { Dropdown } from "antd";
import classNames from "classnames";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { CriteriaModel, TypeOptionKPI } from "core-model";
import { useCreateOptionKPIContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    context?: any;
}
export const CriteriaCreateOptionKPI = observer(({ context }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "option_kpi" });
    const { data, criterias } = useCreateOptionKPIContext();
    // const [levels, setLevels] = useState<any[]>([]);

    // useEffect(() => {
    //     KPI_API.getLevelsKPIs().then(res => {
    //         if (res.Status) {
    //             setLevels(res.Data.data.sort((a, b) => a.id - b.id))
    //         }
    //     })
    // }, [])

    const onAddCriteria = (id) => {
        let result = criterias.find(x => String(x.id) === id)
        if (result) {
            let model: CriteriaModel = {
                id: result.id,
                criteria_name: result.criteria_name,
                target_mark: 0,
                proportion: 0,
                criteria_levels: result.criteria_levels,
            }
            data.criterias = [...data.criterias, model]
        }

    }

    const onRemoveCriteria = (id) => {
        data.criterias = data.criterias.filter(x => x.id !== id)
    }

    return <div className="flex flex-col my-5 space-y-2">
        {data.criterias.map((item, index) =>
            <div key={index} className="space-y-2">
                <div className="flex flex-row items-center space-x-10">
                    <div className=" flex flex-row flex-none w-[600px] items-center space-x-1">
                        <span className="flex-none">{t("criteria")} {index + 1}:</span>
                        <span className="flex-none">{item.criteria_name}:</span>
                        <div className="w-32">
                            {data.type === TypeOptionKPI.GROUP &&
                                <input className={classNames("focus:outline-none w-32 flex-none border-b hover:outline-none text-right",
                                    {
                                        "border-red-400": data.isCheckValidate && (!item.target_mark || item.target_mark === 0)
                                    })}
                                    placeholder={"0"}
                                    value={currencyFormat(item.target_mark)}
                                    onChange={(e) => { item.target_mark = currencyFormatToInt(e.target.value) }}
                                />
                            }
                        </div>
                        {/* <span>VNĐ</span> */}
                    </div>
                    <div className="flex flex-row items-center space-x-1">
                        <span className="">{t("density")}(%):</span>
                        <input className={classNames("focus:outline-none w-14 border-b hover:outline-none text-right",
                            {
                                "border-red-400": data.isCheckValidate && (!item.proportion || item.proportion === 0)
                            })}
                            placeholder={"0"}
                            value={item.proportion}
                            onChange={(e) => {
                                if (isNaN(Number(e.target.value))) {
                                    item.proportion = 0
                                } else {
                                    if (Number(e.target.value) > 100) {
                                        item.proportion = 100;
                                    } else
                                        item.proportion = Number(e.target.value)
                                }
                            }}
                        />
                    </div>
                    {item.id !== 1 &&
                        <button className="hover:text-red-400 text-gray-500"
                            onClick={() => onRemoveCriteria(item.id)}
                        >
                            <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                        </button>
                    }
                </div>
                {item.id !== 1 && data.type !== TypeOptionKPI.GROUP &&
                    <div className="pl-16">
                        <div className="bg-gray-50 rounded w-[300px] flex flex-col p-2 space-x-1">
                            <div className="flex flex-row justify-between px-1">
                                <span className="font-medium">Level</span>
                            </div>
                            {item.criteria_levels?.map((level, i) =>
                                <div key={i} className="flex flex-row justify-between">
                                    <span>{level.level_name}</span>
                                    <input placeholder="0"
                                        className={classNames("focus:outline-none w-14 border-b hover:outline-none text-center bg-transparent",
                                            {
                                                "border-red-400": data.isCheckValidate && (!level.target_mark || level.target_mark === 0)
                                            })}
                                        value={level.target_mark}
                                        onChange={(e) => {
                                            if (isNaN(Number(e.target.value))) {
                                                level.target_mark = 0
                                            } else {
                                                level.target_mark = Number(e.target.value)

                                            }
                                        }}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                }
            </div>
        )}

        <Dropdown
            trigger={['click']}

            menu={{
                items: criterias.filter(x => !data.criterias.find(y => y.id === x.id)).map((item) => ({ key: item.id, label: item.criteria_name })),
                style: { width: 500, height: 300, overflowY: 'auto' },
                onClick: (e) => {
                    onAddCriteria(e.key)

                }
            }}
        >
            <div className="flex flex-row items-center space-x-1 cursor-pointer">
                <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                <span className="text-blue-400">{t('add_criteria')}</span>
            </div>
        </Dropdown>
    </div >
});