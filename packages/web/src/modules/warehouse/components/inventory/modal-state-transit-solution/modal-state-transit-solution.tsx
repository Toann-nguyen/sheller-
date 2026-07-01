// import classNames from 'classnames';
// import { InventoryPositionModel, InventoryProductModel, PROCESSING_STATUS } from 'core-server';
// import { observer } from "mobx-react";
// import { useState } from 'react';
// import Barcode from 'react-barcode';
// import { useTranslation } from 'react-i18next';
// import { Colors } from "web-assets";
// import { ButtonBase, IconBase, ImageView } from "web-components";
// import { ConvertCompleteStatusSolution } from './convert-complete-status';

// interface IProps {
//     position?: InventoryPositionModel
//     product?: InventoryProductModel,
//     onCloseModal: (value: boolean) => void;
// }

// export const ModalSateTransitSolution = observer(({ onCloseModal, product, position }: IProps) => {
//     const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: "create_inventory" });
//     const [selectStatus, setSelectStatus] = useState<PROCESSING_STATUS>()
//     const [isAceptted, setIsAceptted] = useState<"yes" | "no">()

//     const handleConvertStatus = () => {
//         if (selectStatus == PROCESSING_STATUS.CHECKING) {
//             product!.processing_status = PROCESSING_STATUS.CHECKING
//             onCloseModal(false)
//         }
//         if (selectStatus == PROCESSING_STATUS.UN_CHECK) {
//             product!.processing_status = PROCESSING_STATUS.UN_CHECK
//             onCloseModal(false)
//         }
//         if (selectStatus == PROCESSING_STATUS.COMPLETE && isAceptted != undefined) {
//             product!.processing_status = PROCESSING_STATUS.COMPLETE
//             onCloseModal(false)
//         }
//     }

//     return (
//         <div className='flex w-full flex-col justify-between'>
//             <div className='flex-none h-[52px] w-full'>
//                 <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
//                     <span className='text-llg text-black font-medium'>{t('change_status')}</span>
//                     <button onClick={() => { onCloseModal(false) }}>
//                         <IconBase icon='close-outline' size={20} color={Colors.black} />
//                     </button>
//                 </div>
//             </div>

//             <div className="w-full px-3 py-2 flex flex-row justify-between items-center border-b-[1px]">
//                 <div className='flex flex-row space-x-2.5'>
//                     <ImageView
//                         className="w-[86px] h-[48px]"
//                         id={product?.image_ids && product?.image_ids[0]}
//                     />
//                     <div className="flex flex-col space-y-1">
//                         <span className="text-lmd font-medium text-black line-clamp-1">{"HP Pavilion 15-eh2560nd Laptop - HP Store Nederland"}</span>
//                         <span className="text-lxs">SKU: {product?.sku || "11111111"}</span>
//                     </div>
//                 </div>
//                 <span className='text-lmd font-medium'>{t("position")}: {position?.name}</span>
//                 <div className="min-w-[165px] h-full flex flex-col items-center">
//                     <Barcode value={product?.barcode || "1111111111"} width={0.8} height={44} displayValue={false} margin={0} marginLeft={undefined} marginRight={undefined} />
//                     <span className="text-lsm font-normal">{product?.barcode || "1111111111"}</span>
//                 </div>
//             </div>
//             <div className="flex flex-row w-full py-2">
//                 <div className="flex flex-col w-[247px] pl-8 space-y-1">
//                     <span className="text-lmd font-medium">{t("present_status")}</span>
//                     <div className='text-left'>
//                         {product?.processing_status == PROCESSING_STATUS.UN_CHECK && <span
//                             className="bg-gray-50 text-lmd text-gray-700 px-3 py-1 rounded-xl"
//                         >
//                             {t("not_inventory")}
//                         </span>}
//                         {product?.processing_status == PROCESSING_STATUS.CHECKING && <span
//                             className="bg-red-100 text-lmd text-orange-400 px-3 py-1 rounded-xl"
//                         >
//                             {t("inventoring")}
//                         </span>}
//                         {product?.processing_status == PROCESSING_STATUS.COMPLETE &&
//                             <span
//                                 className="bg-green-100 text-lmd text-green-500 px-3 py-1 rounded-xl"
//                             >
//                                 {t("complete")}
//                             </span>
//                         }
//                     </div>
//                 </div>

//                 <div className="flex flex-col w-full pl-8 space-y-1">
//                     <span className="text-lmd font-medium">{t("changed_status")}</span>
//                     <div className='flex flex-row space-x-1'>
//                         <button
//                             onClick={() => setSelectStatus(PROCESSING_STATUS.CHECKING)}
//                             className={classNames(" text-lmd px-3 py-1 rounded-xl",
//                                 { "text-orange-400 bg-red-100": selectStatus == PROCESSING_STATUS.CHECKING },
//                                 { "bg-gray-50 text-lmd text-gray-700 ": selectStatus != PROCESSING_STATUS.CHECKING }
//                             )}
//                         >
//                             {t("inventoring")}
//                         </button>
//                         <button
//                             onClick={() => setSelectStatus(PROCESSING_STATUS.COMPLETE)}
//                             className={classNames(" text-lmd px-3 py-1 rounded-xl",
//                                 { "bg-green-100 text-green-500": selectStatus == PROCESSING_STATUS.COMPLETE },
//                                 { "bg-gray-50 text-lmd text-gray-700 ": selectStatus != PROCESSING_STATUS.COMPLETE }
//                             )}
//                         >
//                             {t("complete")}
//                         </button>
//                         <button
//                             onClick={() => setSelectStatus(PROCESSING_STATUS.UN_CHECK)}
//                             className={classNames(" text-lmd px-3 py-1 rounded-xl",
//                                 { "bg-gray-400 text-white": selectStatus == PROCESSING_STATUS.UN_CHECK },
//                                 { "bg-gray-50 text-lmd text-gray-700 ": selectStatus != PROCESSING_STATUS.UN_CHECK }
//                             )}
//                         >
//                             {t("not_inventory")}
//                         </button>
//                     </div>
//                 </div>
//             </div>
//             {selectStatus == 1 &&
//                 <ConvertCompleteStatusSolution
//                     position={position}
//                     product={product}
//                     onAccepted={setIsAceptted}
//                 />
//             }
//             <div className='flex-none h-[52px] w-full'>
//                 <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
//                     <ButtonBase label={t('cancel') || ''} size='xs' onClick={() => { onCloseModal(false) }} />
//                     <ButtonBase
//                         template='ActionBlueOutline'
//                         size='xs'
//                         label={t('complete') || ''}
//                         onClick={() => handleConvertStatus()}
//                     />
//                 </div>
//             </div>
//         </div >
//     );
// })