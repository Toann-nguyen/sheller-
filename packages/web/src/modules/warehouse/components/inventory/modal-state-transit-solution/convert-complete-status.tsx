// import { mdiCircleSmall } from "@mdi/js";
// import Icon from "@mdi/react";
// import { uesInventoryPositionContext, useCreateInventorysContext } from "core-modules";
// import { IQuantityModel, InventoryPositionModel, InventoryProductModel, PROCESSING_SOLUTION } from "core-server";
// import { observer } from "mobx-react";
// import moment from "moment";
// import { useEffect, useState } from "react";
// import { useTranslation } from "react-i18next";
// import { Colors } from "web-assets";
// import { IconBase, InputEditing, RadioGroup } from "web-components";
// import { DropDownPositionSelect } from "../dropdown-position-select";
// import { DropdownSelectUnits } from "../dropdown-select-unit";

// interface IProps {
//     position?: InventoryPositionModel
//     product?: InventoryProductModel,
//     onAccepted: (value: "yes" | "no" | undefined) => void
// }

// export const ConvertCompleteStatusSolution = observer(({ product, position, onAccepted }: IProps) => {
//     const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: "create_inventory" });
//     const { data } = useCreateInventorysContext()
//     const [isAceptted, setIsAceptted] = useState<"yes" | "no">()
//     const {
//         removePositionFromProduct,
//         addPositionToProduct,
//         removeQuantityFromProductAtPosition,
//         addQuantityToProductAtposition } = uesInventoryPositionContext()

//     const resolveOption = [
//         { value: PROCESSING_SOLUTION.UPDATE_BY_REAL_RESULT, label: t('update_by_checking_result') },
//         { value: PROCESSING_SOLUTION.NEW_LOCATION, label: t('move_to_new_position') },
//         { value: PROCESSING_SOLUTION.REARRENGMENT, label: t('reassignment_position') },
//         { value: PROCESSING_SOLUTION.OTHER, label: t('other') },
//     ]
//     const acceptOption = [
//         { value: "yes", label: t('yes') },
//         { value: "no", label: t('no') },
//     ]

//     useEffect(() => {
//         onAccepted(isAceptted)
//     }, [isAceptted])

//     const handleAcept = (value) => {
//         setIsAceptted(value)
//     }

//     const removeUnit = (position, qtyCombo) => {
//         product!.positions = product!.positions.map((el) => {
//             if (el == position) {
//                 el.quantitiesCombo = el?.quantitiesCombo?.filter(element => element != qtyCombo)
//             }
//             return el
//         })
//     }

//     const addUnit = (position) => {
//         product!.positions = product!.positions.map((el, index) => {
//             if (el == position) {
//                 el.quantitiesCombo = [...el.quantitiesCombo || [], new IQuantityModel()]
//             }
//             return el
//         })
//     }
//     const renderSolutionTitle = (value) => {
//         switch (value) {
//             case PROCESSING_SOLUTION.NEW_LOCATION:
//                 return t("already_move_to_new_positioin")

//             case PROCESSING_SOLUTION.REARRENGMENT:
//                 return t("reassignment_position")
//             default:
//                 return null
//         }
//     }

//     return (
//         <div className='flex flex-col'>
//             <div className="flex flex-row w-full py-2 bg-gray-50">
//                 <div className="flex flex-col w-[247px] pl-8">
//                     <span className="text-lmd font-medium">{t("on_system")}</span>
//                     <span className="text-sm text-gray-700">{t("inventory_number")} - {data?.warehouse?.name || ""} {t("reality_right_now")} {moment().format("DD/MM/YY HH:MM")}</span>
//                     <div className="flex flex-row w-full items-center">
//                         <Icon path={mdiCircleSmall} size={1} />
//                         {/* <span className="">{t("quantity")}: {product?.viewHistory?.system_qty_detail?.reduce((acc, value) => acc + Number(value.qty), 0)} {t("product")}</span> */}
//                         <span className="">{t("quantity")}: {product?.viewHistory?.recent_update_quantitty} {product?.viewHistory?.counting_unit?.name} </span>
//                     </div>
//                     <div className="flex flex-row w-full items-start">
//                         <Icon className='' path={mdiCircleSmall} size={1} />
//                         <span className="">{t("quality")}: {product?.viewHistory?.recent_update_quality || t("not_update")}</span>
//                     </div>
//                 </div>

//                 <div className="flex flex-col w-full pl-8 pr-3">
//                     <span className="text-lmd font-medium">{t("by_real_inventory")}</span>
//                     <span className="w-[247px] text-sm text-gray-700">{t("inventory_number")} - {data?.warehouse?.name || ""} {t("real_inventory")} {moment().format("DD/MM/YY HH:MM")}</span>
//                     <div className="flex flex-col w-full items-start">
//                         {product?.quantities.map((el, index) => (
//                             <div key={index} className='flex flex-row items-center'>
//                                 <Icon className='' path={mdiCircleSmall} size={1} />
//                                 <span className="">{t("quantity")}:</span>
//                                 <div className='w-[50px] flex flex-col'>
//                                     <InputEditing className="w-full border-b-[1px] text-center"
//                                         value={el.quantity}
//                                         onChange={value => {
//                                             el.quantity = value
//                                         }}
//                                     />
//                                 </div>
//                                 <DropdownSelectUnits
//                                     value={el.units?.name}
//                                     onSelect={(value) => {
//                                         el.units = value
//                                     }} className="text-lmd font-normal" />
//                                 <div className='cursor-pointer'
//                                     onClick={() => { }}>
//                                     {product!.quantities!.length - 1 == index && <a onClick={() => addQuantityToProductAtposition(product, position!.id)}><IconBase icon={"add-outline"} size={"14px"} color={Colors.blue[400]} /></a>}
//                                     {product!.quantities!.length - 1 != index && <a onClick={() => removeQuantityFromProductAtPosition(product, el, position!.id)}><IconBase icon={"minas-outline"} size={"14px"} color={Colors.red[400]} /></a>}
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                     <textarea
//                         onChange={() => { }}
//                         className='border border-gray-200 w-full h-[61px] px-3 outline-none resize-none'
//                         placeholder={t("enter_quality") || ""}
//                     />
//                 </div>
//             </div>
//             {Number(product?.viewHistory?.recent_update_quantitty) == (product!.quantities.reduce((ac, value) => ac + Number(value.quantity), 0)) ? null :
//                 <div className='flex flex-col w-full pt-2'>
//                     {Number(product?.viewHistory?.recent_update_quantitty) > (product!.quantities.reduce((ac, value) => ac + Number(value.quantity), 0))
//                         ? <span className='w-full px-2 text-md bg-red-50 text-red-300'>{t("less_than")}</span>
//                         : <span className='w-full px-2 text-md bg-red-50 text-red-300'>{t("greater_than")}</span>}
//                     <RadioGroup
//                         onChange={(value) => handleAcept(value)}
//                         className='px-2'
//                         vertical
//                         primary
//                         value={isAceptted}
//                         data={acceptOption}
//                     />
//                 </div>
//             }
//             {isAceptted == "yes" && <>
//                 <div className='flex flex-row w-full px-4 py-3'>
//                     <div className='flex flex-[2] flex-col '>
//                         <span className="text-lmd font-medium pb-1.5">{t("solution")}</span>
//                         <RadioGroup
//                             onChange={(value) => product!.processing_solution = value}
//                             vertical
//                             primary
//                             data={resolveOption}
//                         />
//                     </div>
//                     {product!.processing_solution! > 0 && product!.processing_solution! < 3 &&
//                         <div className='flex flex-[3] p-2.5 flex-col bg-gray-50'>
//                             <span className='text-lmd font-medium'>{renderSolutionTitle(product?.processing_solution)}</span>
//                             {product?.positions.map((item, index) => (
//                                 <div key={index} className="w-full flex flex-row space-x-3 pt-1.5 items-start">
//                                     <div className='flex flex-row flex-1 justify-between'>
//                                         <DropDownPositionSelect
//                                             value={item.position?.name}
//                                             onSelect={(value) => item.position = value} className="w-[100px]" />
//                                         <div className='flex flex-col'>
//                                             {item?.quantitiesCombo?.map((el, index) => (
//                                                 <div key={index} className='flex flex-row space-x-2 items-end'>
//                                                     <div className='w-[50px]'>
//                                                         <InputEditing
//                                                             value={el.quantity}
//                                                             className="w-full border-b-[1px] text-center"
//                                                             onChange={(value) => el.quantity = value}
//                                                         />
//                                                     </div>
//                                                     <DropdownSelectUnits
//                                                         value={el.units?.name}
//                                                         onSelect={(value) => el.units = value} className="text-lmd font-normal" />
//                                                     <div className='cursor-pointer'
//                                                         onClick={() => { }}
//                                                     >
//                                                         {item!.quantitiesCombo!.length - 1 == index && <a onClick={() => addUnit(item)}><IconBase icon={"add-outline"} size={"14px"} color={Colors.blue[400]} /></a>}
//                                                         {item!.quantitiesCombo!.length - 1 != index && <a onClick={() => removeUnit(item, el)}><IconBase icon={"minas-outline"} size={"14px"} color={Colors.red[400]} /></a>}
//                                                     </div>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     </div>
//                                     <div className='cursor-pointer'
//                                         onClick={() => removePositionFromProduct(product, item, position?.id)}
//                                     >
//                                         <IconBase icon={"delete-outline"} size={"14px"} color={Colors.gray[400]} />
//                                     </div>
//                                 </div>
//                             ))}
//                             <div
//                                 onClick={() => { product && addPositionToProduct(product, position?.id) }}
//                                 className="flex flex-row pt-1.5 space-x-1">
//                                 <IconBase icon={"add-outline"} size={"14px"} color={Colors.blue[400]} />
//                                 <span className="cursor-pointer text-lxs font-normal text-blue-400 underline">{t("add")}</span>
//                             </div>
//                         </div>}
//                 </div>
//                 <div className='flex flex-col px-4 pb-3 w-full'>
//                     <span className="text-lmd font-medium pb-1.5">{t("handler_opinion")}</span>
//                     <textarea
//                         value={product?.processing_notes || ""}
//                         onChange={(e) => product!.processing_notes = e.target.value}
//                         placeholder={t("enter_opinion") || ""}
//                         className='outline-none border px-3 py-2.5 w-full h-[120px] resize-none'
//                     />
//                 </div>
//             </>}
//         </div>
//     )
// })