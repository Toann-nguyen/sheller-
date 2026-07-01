// import { Collapse } from "antd";
// import { dataDateRangeFilterCallBack } from "core-assets";
// import { ContactsContext, ContactsContextType } from "core-modules";
// import { ContactAPI } from "core-server";
// import { useCoreStores } from "core-store";
// import { observer } from "mobx-react";
// import { useContext, useEffect, useState } from "react";
// import { useTranslation } from "react-i18next";
// import { dataAge, dataStatusAssign } from "web-common";
// import { BaseSelect, IconBase, ItemChip } from "web-components";
// import { FilterSelectEmployee } from "./filter-contact/filter-select-employee";
// import { FilterSelectProduct } from "./filter-contact/filter-select-product";
// export const ContactFilterContainer = observer(() => {
//     const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'filter' })
//     const { filter, onRefresh, setFilter } = useContext(ContactsContext) as ContactsContextType;
//     const [statusShort, setShowStatus] = useState(true);
//     const [levelStatus, setLevelStatus] = useState<any[]>([])
//     const { cacheStore } = useCoreStores()
//     const dataLocation = [{
//         type: "vietnam",
//     },
//     {
//         type: "japan",
//     }]

//     useEffect(() => {
//         ContactAPI.listStatusContact({ is_get_all: 1, is_active: 1 }).then((res) => {
//             if (res.Status)
//                 setLevelStatus(res.Data.data);
//         })
//     }, [])

//     useEffect(() => {
//         // filter.age_group = dataAge.map(x => `${x.from}:${x.to}`).join(',')
//     }, [])

//     const onSelectAllLevelStatus = (item) => {
//         let lstItemStatus: any[] = filter.level_ids ? filter.level_ids.split(',') : [];
//         for (let index = 0; index < item.levels.length; index++) {
//             const element = item.levels[index];
//             if (!lstItemStatus.includes(String(element.id))) {
//                 lstItemStatus = [...lstItemStatus, String(element.id)];
//             }
//         }
//         filter.level_ids = lstItemStatus.join(',');
//         onRefresh();
//     }

//     const onChangeLvel = (item) => {
//         let arr: any[] = filter.level_ids ? filter.level_ids?.split(',') : [];
//         if (arr?.find(x => x === String(item.id))) {
//             filter.level_ids = arr.filter(x => x !== String(item.id)).join(',');
//         } else {
//             filter.level_ids = [...arr, String(item.id)].join(',');
//         }
//         onRefresh();
//     }

//     const showAllSelectLevel = (lstCheck) => {
//         let isShow = false;
//         let arr: string[] = filter.level_ids ? filter.level_ids?.split(',') : [];
//         for (let index = 0; index < lstCheck.length; index++) {
//             const element = lstCheck[index];
//             if (!arr.includes(String(element.id))) {
//                 isShow = true;
//             }
//         }
//         return isShow;
//     }

//     const onChangeStateAssign = (item) => {
//         if (filter.state.find(x => x === item.id)) {
//             filter.state = filter.state.filter(x => x != item.id)
//         }
//         else {
//             filter.state = [...filter.state, item.id]
//         }
//         onRefresh()
//     }

//     const onChangeAge = (item) => {
//         let lst = filter.age_group?.split(',');
//         if (lst?.includes(item)) {
//             lst = lst.filter(x => x !== item);
//             filter.age_group = lst.join(',');
//         } else {
//             filter.age_group = [...lst || [], item].join(',');
//         }
//         onRefresh()
//     }

//     const onChangeSource = (item) => {
//         let lst = filter.source?.split(',');
//         if (lst?.includes(String(item.id))) {
//             lst = lst.filter(x => x !== String(item.id));

//         } else {
//             lst = [...lst || [], String(item.id)];
//         }
//         console.log('lst', lst)
//         filter.source = lst.join(',');
//         onRefresh()
//     }

//     const onSelectAllSource = () => {
//         filter.source = cacheStore.sources.map(x => x.id).join(",");
//         onRefresh()
//     }

//     const onSelectAllAge = () => {
//         filter.age_group = dataAge.map(x => `${x.from}:${x.to}`).join(",");
//         onRefresh()
//     }

//     let levelIds = filter.level_ids ? filter.level_ids?.split(",") : [];
//     return (
//         <div className="flex-none border-r">
//             <div className={"block relative z-10 h-full"}>
//                 <div className="flex flex-col sm:max-w-xs max-h-full p-3 space-y-3 ">
//                     <BaseSelect
//                         showSelectAll={filter.state.length !== dataStatusAssign.length}
//                         onChangeAll={() => {
//                             filter.state = dataStatusAssign.map(x => x.id);
//                             onRefresh()
//                         }}
//                         title={t('assign_status')}
//                         data={dataStatusAssign}
//                         renderItem={(item, index) =>
//                             <ItemChip key={index}
//                                 showIcon
//                                 checked={!!filter.state.find(x => x === item.id)}
//                                 label={t(item.title)}
//                                 onChange={() => {
//                                     onChangeStateAssign(item);

//                                 }}
//                             />
//                         }
//                     />
//                     <div className="flex flex-col space-y-[10px] w-full">
//                         <div className="flex flex-row justify-between">
//                             <div className="flex flex-row items-center space-x-1">
//                                 <span className="text-lmd font-medium">{t('status')}</span>
//                                 <button onClick={() => setShowStatus(!statusShort)}>
//                                     <IconBase icon={statusShort ? "detail-1" : "detail-2"} size={"18px"} />
//                                 </button>
//                             </div>

//                         </div>

//                         <div className="flex flex-col space-y-2">
//                             {levelStatus.map((item, index) =>
//                                 <div key={index} className="space-y-1">
//                                     <Collapse>
//                                         <Collapse.Panel key={String(index)}
//                                             header={<div className="flex flex-row justify-between items-center">
//                                                 {levelStatus.length > 1 &&
//                                                     <div>
//                                                         <span className="text-xs">{item.name}</span>
//                                                     </div>
//                                                 }
//                                                 {showAllSelectLevel(item.levels) &&
//                                                     <a className="flex-none"
//                                                         onClick={(e) => {
//                                                             onSelectAllLevelStatus(item)
//                                                             e.stopPropagation()
//                                                         }}>
//                                                         <span className="text-xs text-blue-400">{t("all")}</span>
//                                                     </a>
//                                                 }
//                                             </div>
//                                             }>
//                                             <div className="flex flex-row flex-wrap gap-2">
//                                                 {item.levels.map((obj, i) =>
//                                                     <ItemChip key={i}
//                                                         checked={levelIds.includes(String(obj.id))}
//                                                         showTooltip
//                                                         tooltipLabel={obj.name}
//                                                         textClassName={statusShort ? "" : "text-sm"}
//                                                         label={statusShort ? obj.short_name : obj.name}
//                                                         onChange={() => {
//                                                             onChangeLvel(obj)
//                                                         }}
//                                                     />
//                                                 )}
//                                             </div>
//                                         </Collapse.Panel>
//                                     </Collapse>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                     <BaseSelect
//                         showSelectAll={false}
//                         onChangeAll={() => { }}
//                         title={t('time_callback')}
//                         data={dataDateRangeFilterCallBack}
//                         renderItem={(item, index) =>
//                             <ItemChip
//                                 checked={item.type === filter.types[1].typeTime}
//                                 key={index}
//                                 showIcon
//                                 label={item.name}
//                                 onChange={() => {
//                                     filter.types[1].start = item.fromDate.format('DD-MM-YYYY');
//                                     filter.types[1].end = item.toDate.format('DD-MM-YYYY');
//                                     filter.types[1].typeTime = item.type;
//                                     onRefresh()
//                                 }}
//                             />
//                         }
//                     />

//                     <FilterSelectProduct />
//                     <FilterSelectEmployee />
//                     <BaseSelect
//                         showSelectAll={cacheStore.sources.length !== filter.source?.split(',').length}
//                         onChangeAll={onSelectAllSource}
//                         title={t('source')}
//                         data={cacheStore.sources}
//                         renderItem={(item, index) =>
//                             <ItemChip
//                                 checked={!!filter.source?.split(',').find(x => x === String(item.id))}
//                                 key={index}
//                                 showIcon
//                                 label={item.name}
//                                 onChange={() => {
//                                     onChangeSource(item)
//                                 }}
//                             />
//                         }
//                     />

//                     <BaseSelect
//                         showSelectAll={dataAge.length !== filter.age_group?.split(',').length}
//                         onChangeAll={onSelectAllAge}
//                         title={t('age')}
//                         data={dataAge}
//                         renderItem={(item, index) =>
//                             <ItemChip
//                                 checked={!!filter.age_group?.split(',').find(x => x === `${item.from}:${item.to}`)}
//                                 key={index}
//                                 showIcon
//                                 label={`${String(item.from)} ${t("to")} ${String(item.to)}`}
//                                 onChange={() => {
//                                     onChangeAge(`${item.from}:${item.to}`);
//                                 }}
//                             />
//                         }
//                     />
//                     {/* <BaseSelect
//                         showSelectAll={false}
//                         onChangeAll={() => { }}
//                         title={t('location')}
//                         data={dataLocation}
//                         renderItem={(item, index) =>
//                             <ItemChip key={index}
//                                 showIcon
//                                 // checked={item.id == filter.has_assigned || filter.has_assigned === 5}
//                                 label={t(item.type)}
//                                 onChange={() => {
//                                     // filter.has_assigned = item.id as any
//                                     // onRefresh()
//                                 }}
//                             />
//                         }
//                     /> */}

//                 </div>
//             </div>
//         </div>
//     );
// })
