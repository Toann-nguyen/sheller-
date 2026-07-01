import classNames from "classnames";
import { useProductDetailContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, SlideViewImage } from "web-components";

const dataSupplier = [
    {
        id: 1,
        name: 'Công ty TNHH Phân phối DGWORLD',
        address: 'Số nhà 10/129 Nguyễn Trãi, Tổ 12A, Phường Thượng Đình, Thanh Xuân, thành phố Hà Nội'
    },
    {
        id: 2,
        name: 'Công ty Phân phối FPT',
        address: 'Số nhà 10/129 Nguyễn Trãi, Tổ 12A, Phường Thượng Đình, Thanh Xuân, thành phố Hà Nội, Việt Nam'
    },
    {
        id: 3,
        name: 'Công ty Phân phối OWS',
        address: 'Số nhà 10/129 Nguyễn Trãi, Tổ 12A, Phường Thượng Đình, Thanh Xuân, thành phố Hà Nội'
    },
    {
        id: 4,
        name: 'Công ty TNHH Phân phối Tiên Tiến',
        address: 'Số nhà 10/129 Nguyễn Trãi, Tổ 12A, Phường Thượng Đình, Thanh Xuân, thành phố Hà Nội'
    },

]
export const ListInformationProductDetail = observer(() => {
    const { t, } = useTranslation("product", { keyPrefix: "detail" });
    const [openModalShowAllSupplier, setOpenModalShowAllSupplier] = useState(false);
    const { dataDetail } = useProductDetailContext();
    return (
        <div className="flex m-3">
            <div className="flex w-[280px] flex-none flex-col gap-2">
                {dataDetail?.image_ids && dataDetail.image_ids.length > 0 ?
                    <SlideViewImage images={dataDetail?.image_ids as number[]}
                        classNameItem="border hover:border-blue-400 bg-gray-100 w-[52px] h-[52px] flex-none object-cover"
                        classNamePreview="w-[280px] h-[280px] flex-none object-cover" />
                    :
                    <img src={dataDetail?.logo} className="w-[280px] h-[280px] flex-none object-cover" />
                }
            </div>
            <div className="flex flex-col gap-[6px]">
                <div className="flex items-start gap-2">
                    <div className="flex items-center ml-4">
                        <div className="w-0 h-0 border-t-[24px] border-t-transparent  border-r-[8px] border-r-orange-400"></div>
                        <div className="flex items-center gap-1 bg-orange-400 p-1 text-white flex-none">
                            <IconBase icon="product-outline" size="16px" color={Colors.white} />
                            <span className="text-lmd">{dataDetail?.is_service ? t('service') : t('product')}</span>
                        </div>
                        <div className="w-0 h-0 border-b-[24px] border-b-transparent  border-l-[8px] border-l-orange-400"></div>
                    </div>
                    <div className="flex items-end gap-2">
                        <span className="text-[20px] leading-[28px] text-gray-900 font-medium min-w-[462px] w-[60%]">{dataDetail.name}</span>
                        {/* <span className="text-[20px] leading-[28px] text-gray-900 font-medium">Máy lọc không khí LG Puricare 360 Hit</span> */}
                        <div className="flex gap-1 text-lmd text-gray-500 flex-none mb-1">
                            <IconBase icon="lastupdate-outline" size="16px" color={Colors.gray[500]} />
                            <span>{t('update')}: {moment(dataDetail?.created_at).format('DD/MM/YYYY')}</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex w-[100px] justify-end flex-none">
                        {t('industry')}:
                    </div>
                    <div className="flex items-center gap-2 text-lmd text-gray-700 ">
                        {dataDetail?.category_data?.map((item, index) => {
                            return (
                                <div className="flex items-center gap-2">
                                    <span key={item.id}>{item.name} </span>
                                    <span className={classNames({ "hidden": index + 1 === dataDetail?.category_data?.length })}> &gt;</span>
                                </div>
                            )
                        }
                        )}
                    </div>
                </div>
                {/* <div className="flex items-center gap-2">
                    <div className="flex w-[100px] justify-end flex-none text-lmd text-gray-700">
                        {t('brand')}:
                    </div>
                    <div className="text-lmd text-gray-700 ">LG Electronics</div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex w-[100px] justify-end flex-none text-lmd text-gray-700">
                        {t('produce')}:
                    </div>
                    <div className="text-lmd text-gray-700 ">Công ty TNHH LG Electronics</div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex w-[100px] justify-end flex-none text-lmd text-gray-700">
                        {t('origin')}:
                    </div>
                    <div className="text-lmd text-gray-700 ">Hàn Quốc</div>
                </div>
                <div className="flex gap-7">
                    <div className="flex w-[100px] justify-end flex-none text-lmd text-gray-700">
                        {t('provide')}:
                    </div>
                    <ul className="text-lmd flex gap-[6px] flex-col text-gray-700 list-disc">
                        {dataSupplier?.length <= 3 && dataSupplier?.map((item, index) => (
                            <li key={index}>{item.name}</li>
                        ))}
                        {dataSupplier?.length > 3 && dataSupplier?.slice(0, 2).map((item, index) => (
                            <li key={index}>{item.name}</li>
                        ))}
                        {dataSupplier?.length > 3 &&
                            <span
                                className="text-blue-400 cursor-pointer"
                                onClick={() => setOpenModalShowAllSupplier(true)}
                            >
                                {t('all_suppliers')}
                            </span>}
                    </ul>
                    {openModalShowAllSupplier && <ModalShowAllSupplierProductDetail data={dataSupplier} open={openModalShowAllSupplier} setOpen={setOpenModalShowAllSupplier} />}
                </div>
                {
                    dataDetail?.configurable_attributes?.map((item, index) => (
                        <div key={item?.name} className="flex items-center gap-2">
                            <div className="flex w-[100px] justify-end flex-none text-lmd text-gray-700">
                                {item?.name}:
                            </div>
                            <div className="flex gap-[10px] items-center">
                                {item?.values && item?.values.map((value, index) => (
                                    <div key={value} className="text-lmd text-gray-700 border border-gray-100 px-2 py-1 ">{value}</div>
                                ))}
                            </div>
                        </div>
                    ))
                } */}
            </div>
        </div >
    )
});