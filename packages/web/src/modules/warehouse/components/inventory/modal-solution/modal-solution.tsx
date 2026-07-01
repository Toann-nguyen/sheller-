// import { mdiCircleSmall } from '@mdi/js';
// import { Icon } from '@mdi/react';
// import { uesInventoryPositionContext, useCreateInventorysContext } from 'core-modules';
// import { IQuantityModel, InventoryPositionModel, InventoryProductModel, PROCESSING_SOLUTION } from 'core-server';
// import { observer } from "mobx-react";
// import moment from "moment";
// import Barcode from 'react-barcode';
// import { useTranslation } from 'react-i18next';
// import { Colors } from "web-assets";
// import { ButtonBase, IconBase, ImageView, InputEditing, RadioGroup } from "web-components";
// import { DropDownPositionSelect } from '../dropdown-position-select';
// import { DropdownSelectUnits } from '../dropdown-select-unit';

// interface IProps {
//     position?: InventoryPositionModel
//     product?: InventoryProductModel,
//     onCloseModal: (value: boolean) => void;
//     onSelect?: (item: any[]) => void;
// }

// export const ModalSolution = observer(({ onCloseModal, onSelect, product, position }: IProps) => {
//     const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: "create_inventory" });
//     const { data } = useCreateInventorysContext()
//     const { removePositionFromProduct, addPositionToProduct } = uesInventoryPositionContext()

//     const optionData = [
//         { value: PROCESSING_SOLUTION.UPDATE_BY_REAL_RESULT, label: t('update_by_checking_result') },
//         { value: PROCESSING_SOLUTION.NEW_LOCATION, label: t('move_to_new_position') },
//         { value: PROCESSING_SOLUTION.OTHER, label: t('other') },
//     ]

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

//     const handleSelectSolution = (value) => {
//         product!.processing_solution = value
//     }

//     return (
//         <div className='flex w-full flex-col justify-between'>
//             {/*  header */}
//             <div className='flex-none h-[52px] w-full'>
//                 <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
//                     <span className='text-llg text-black font-medium'>{t('solution')}</span>
//                     <button onClick={() => { onCloseModal(false) }}>
//                         <IconBase icon='close-outline' size={20} color={Colors.black} />
//                     </button>
//                 </div>
//             </div>
//             {/* content */}
//             <div className='w-full flex flex-col'>
//                 {/* product infom */}
//                 <div className="w-full px-3 py-2 flex flex-row justify-between items-center border-b-[1px]">
//                     <div className='flex flex-row space-x-2.5'>
//                         <ImageView
//                             className="w-[86px] h-[48px]"
//                             id={product?.image_ids && product?.image_ids[0]}
//                         />
//                         <div className="flex flex-col space-y-1">
//                             <span className="text-lmd font-medium text-black line-clamp-1">{product?.name}</span>
//                             <span className="text-lxs">SKU: {product?.sku || "not found"}</span>
//                         </div>
//                     </div>
//                     <span className='text-lmd font-medium'>{t("position")}: {position?.name}</span>
//                     <div className="min-w-[165px] h-full flex flex-col items-center">
//                         <Barcode value={product?.barcode || "1111111111"} width={0.8} height={44} displayValue={false} margin={0} marginLeft={undefined} marginRight={undefined} />
//                         <span className="text-lsm font-normal">{product?.barcode || "1111111111"}</span>
//                     </div>
//                 </div>
//                 {/* check inform */}
//                 <div className="flex flex-row w-full py-2 bg-gray-50">
//                     {/*  history check number*/}
//                     <div className="flex flex-col w-[247px] pl-8">
//                         <span className="text-lmd font-medium">{t("on_system")}</span>
//                         <span className="text-sm text-gray-700">{t("inventory_number")} - {data?.warehouse?.name || ""} {t("reality_right_now")} {" "}
//                             {product?.viewHistory?.last_update != null ? moment(product?.viewHistory?.last_update).format("HH:mm DD-MM-YYYY") : t("not_update")}
//                         </span>
//                         <div className="flex flex-row w-full items-center">
//                             <Icon path={mdiCircleSmall} size={1} />
//                             <span className="">{t("quantity")}: {product?.viewHistory?.system_qty_detail?.reduce((acc, value) => acc + Number(value.qty), 0)} {t("product")}</span>
//                         </div>
//                         <div className="flex flex-row w-full items-start">
//                             <Icon className='' path={mdiCircleSmall} size={1} />
//                             <span className="">{t("quality")}: {product?.viewHistory?.recent_update_quality || t("not_update")}</span>
//                         </div>
//                     </div>
//                     {/* real check number */}
//                     <div className="flex flex-col w-[247px] pl-8">
//                         <span className="text-lmd font-medium">{t("by_real_inventory")}</span>
//                         <span className="text-sm text-gray-700">{t("inventory_number")} - {data?.warehouse?.name || ""} {t("real_inventory")} {moment().format("DD/MM/YY HH:MM")}</span>
//                         <div className="flex flex-row w-full items-center">
//                             <Icon path={mdiCircleSmall} size={1} />
//                             <span className="">{t("quantity")}: {product?.quantities?.reduce((acc, value) => acc + Number(value.quantity), 0)} {t("product")}</span>
//                         </div>
//                         <div className="flex flex-row w-full items-start">
//                             <Icon className='' path={mdiCircleSmall} size={1} />
//                             <span className="">{t("quality")}: {product?.quality || t("not_update")}</span>
//                         </div>
//                     </div>
//                 </div>
//                 {/* solution */}
//                 <div className='flex flex-row w-full px-4 py-3'>
//                     <div className='flex flex-[2] flex-col '>
//                         <span className="text-lmd font-medium pb-1.5">{t("solution")}</span>
//                         <RadioGroup
//                             key={product?.id}
//                             onChange={(value) => handleSelectSolution(value)}
//                             vertical
//                             primary
//                             data={optionData}
//                         />
//                     </div>
//                     {product!.processing_solution == PROCESSING_SOLUTION.NEW_LOCATION && <div className='flex flex-[3] p-2.5 flex-col bg-gray-50'>
//                         <span className='text-lmd font-medium'>{t("already_move_to_new_positioin")}</span>
//                         {product?.positions.map((item, index) => (
//                             <div key={index} className="w-full flex flex-row space-x-3 pt-1.5 items-center">
//                                 <div className='flex flex-row flex-1 items-start justify-between'>
//                                     <DropDownPositionSelect
//                                         value={item.position?.name ?? t("select_position")}
//                                         onSelect={() => { }} className="w-[100px]" />
//                                     <div className='flex flex-col'>
//                                         {item?.quantitiesCombo?.map((el, index) => (
//                                             <div key={index} className='flex flex-row space-x-2 items-end'>
//                                                 <div className='w-[50px]'>
//                                                     <InputEditing
//                                                         value={el.quantity}
//                                                         className="w-full border-b-[1px] text-center"
//                                                         onChange={(value) => el.quantity = value}
//                                                     />
//                                                 </div>
//                                                 <DropdownSelectUnits
//                                                     onSelect={() => { }}
//                                                     value={undefined} className="text-lmd font-normal" />
//                                                 <div className='cursor-pointer'
//                                                     onClick={() => { }}
//                                                 >
//                                                     {item!.quantitiesCombo!.length - 1 == index && <a onClick={() => addUnit(item)}><IconBase icon={"add-outline"} size={"14px"} color={Colors.blue[400]} /></a>}
//                                                     {item!.quantitiesCombo!.length - 1 != index && <a onClick={() => removeUnit(item, el)}><IconBase icon={"minas-outline"} size={"14px"} color={Colors.red[400]} /></a>}
//                                                 </div>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 </div>
//                                 <div className='cursor-pointer'
//                                     onClick={() => removePositionFromProduct(product, item, position?.id)}
//                                 >
//                                     <IconBase icon={"delete-outline"} size={"14px"} color={Colors.gray[400]} />
//                                 </div>
//                             </div>
//                         ))}
//                         <div
//                             onClick={() => { product && addPositionToProduct(product, position?.id) }}
//                             className="flex flex-row pt-1.5 space-x-1">
//                             <IconBase icon={"add-outline"} size={"14px"} color={Colors.blue[400]} />
//                             <span className="cursor-pointer text-lxs font-normal text-blue-400 underline">{t("add")}</span>
//                         </div>
//                     </div>}
//                 </div>
//                 {/* note */}
//                 <div className='flex flex-col px-4 pb-3 w-full'>
//                     <span className="text-lmd font-medium pb-1.5">{t("handler_opinion")}</span>
//                     <textarea
//                         value={product?.processing_notes || ""}
//                         onChange={(e) => product!.processing_notes = e.target.value}
//                         placeholder={t("enter_opinion") || ""}
//                         className='outline-none border px-3 py-2.5 w-full h-[120px] resize-none'
//                     />
//                 </div>
//             </div>

//             <div className='flex-none h-[52px]  w-full'>
//                 <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
//                     <ButtonBase label={t('cancel') || ''} size='xs' onClick={() => { onCloseModal(false) }} />
//                     <ButtonBase
//                         template='ActionBlueOutline'
//                         size='xs'
//                         label={t('complete') || ''}
//                         onClick={() => { }}
//                     />
//                 </div>
//             </div>
//         </div >
//     );
// })