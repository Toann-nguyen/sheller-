import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { GENDER_TYPE } from "core-model";
import { useContactDetailContext } from "core-modules";
import { ContactAPI, IProduct } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CollapseExtend, IconBase, ImageView } from "web-components";
import { AvatarNameInfor } from "../../components/detail-contact/full-detail/avatar-name-infor";
import { DetailContactModal } from "../modal-detail-contact/modal-detail-contact";

export const ContactCustomerDetailInformation = observer(() => {
    const [t] = useTranslation("contact", { keyPrefix: "detail_contact" });
    const [openInfor, setOpenInfor] = useState(false);
    const [openWishlist, setOpenWishlist] = useState(false);
    const { detail, type } = useContactDetailContext();
    const [wishlist, setWishlist] = useState<IProduct[]>([]);
    let modalRef = useRef<any>(null);
    let dataGender = [
        {
            label: t('female'),
            value: GENDER_TYPE.FEAMALE
        },
        {
            label: t('male'),
            value: GENDER_TYPE.MALE
        },
        {
            label: t('other'),
            value: GENDER_TYPE.OTHER
        }
    ]

    useEffect(() => {
        if (detail?.id) {
            if (type === "CUSTOMER") {
                ContactAPI.getWishlist({ customer_id: detail?.id }).then((res) => {
                    setWishlist(res.Data.data);
                })
            }
            if (type === "CONTACT") {
                ContactAPI.getWishlist({ lead_id: detail?.id }).then((res) => {
                    setWishlist(res.Data.data);
                })
            }
        }
    }, [detail?.id])

    return (
        <div className="w-[270px] h-full flex-none border-r">
            <AvatarNameInfor />
            <div>
                <div
                    onClick={() => { setOpenInfor(!openInfor) }}
                    className="cursor-pointer group border-b flex flex-row justify-between items-center px-3 py-2">
                    <div className="flex flex-row space-x-2 items-center">
                        <IconBase icon="profile-outline" size={16} color={Colors.blue[600]} />
                        <span className="font-medium text-blue-600 text-llg">{t("infor")}</span>
                        <span onClick={(e) => {
                            modalRef.current?.open();
                            e.stopPropagation()
                        }}
                            className="cursor-pointer text-blue-400 invisible group-hover:visible">{t('see_detail')}</span>
                    </div>
                    <IconBase icon={openInfor ? "arrowup" : "arrowdown"} size={16} color={Colors.gray[500]} />
                </div>
                <CollapseExtend isOpen={openInfor}>
                    <div className="text-gray-700 p-3 space-y-2">
                        <div className="flex flex-row items-center space-x-2">
                            <IconBase icon="call-outline" size={16} color={"currentColor"} />
                            <span className="text-gray-700 text-lmd">{detail?.phone_default || detail?.phone_number}</span>
                        </div>
                        <div className="flex flex-row items-center space-x-2">
                            <IconBase icon="mail-outline" size={16} color={"currentColor"} />
                            <span className="text-gray-700 text-lmd">{detail?.email_default || detail?.email}</span>
                        </div>
                        {detail?.address &&
                            <div className="flex flex-row items-center space-x-2">
                                <IconBase icon="location-outline" size={16} color={"currentColor"} />
                                <span className="text-gray-700 text-lmd">{detail?.address}</span>
                            </div>
                        }
                        <div className="flex flex-row items-center space-x-4">
                            {detail?.dob &&
                                <div className="flex flex-row items-center space-x-2">
                                    <IconBase icon="birthday-outline" size={16} color={"currentColor"} />
                                    <span className="text-gray-700 text-lmd">{moment(detail?.dob).format('DD/MM/YYYY')}</span>
                                </div>
                            }
                            {String(detail?.gender) !== "0" &&
                                <div className="flex flex-row items-center space-x-2">
                                    <IconBase icon="gender-outline" size={16} color={"currentColor"} />
                                    <span className="text-gray-700 text-lmd">{dataGender.find(x => String(x.value) === String(detail?.gender))?.label}</span>
                                </div>
                            }
                        </div>
                        {detail?.cccd &&
                            <div className="flex flex-row items-center space-x-2">
                                <IconBase icon="id-outline" size={16} color={"currentColor"} />
                                <span className="text-gray-700 text-lmd">{detail?.cccd}</span>
                            </div>
                        }
                    </div>
                </CollapseExtend>
                <div
                    onClick={() => { setOpenWishlist(!openWishlist) }}
                    className="cursor-pointer border-b flex flex-row justify-between items-center px-3 py-2">
                    <div className="flex flex-row space-x-2 items-center">
                        <IconBase icon="favorite-outline" size={16} color={Colors.blue[600]} />
                        <span className="font-medium text-blue-600 text-llg">{t("wishlist")}</span>
                    </div>
                    <IconBase icon={openWishlist ? "arrowup" : "arrowdown"} size={16} color={Colors.gray[500]} />
                </div>
                <CollapseExtend isOpen={openWishlist}>
                    <div>
                        {wishlist.map((item, index) =>
                            <ItemProduct item={item} key={index} />
                        )}
                    </div>
                </CollapseExtend>
            </div>
            <DetailContactModal ref={modalRef} />
        </div>
    );
})

const ItemProduct = ({ item }) => {
    let listPrice = item?.price_settings?.filter(x => x.customer_group_id === 0);
    let listPriceSort = listPrice?.sort((a, b) => a.price! - b.price!);
    let maxPrice = listPriceSort?.[listPriceSort.length - 1];
    let minPrice = listPriceSort?.[0];
    return <div className="flex flex-row px-3 border-b py-2 space-x-2">
        <ImageView id={item.id} className="w-[50px] h-[50px] flex-none rounded" />
        <div className="flex flex-col space-y-1">
            <span className="text-gray-900 font-medium text-lmd">{item?.name}</span>
            <span className="text-gray-500 text-lxs">SKU: {item?.sku}</span>
            {listPrice && listPrice.length > 1 &&
                <span>{currencyFormat(minPrice?.price)} {CURRENCY_MONEY.VND} - {currencyFormat(maxPrice?.price)} {CURRENCY_MONEY.VND}</span>
            }
            {listPrice && listPrice.length === 1 &&
                <span>{currencyFormat(listPrice[0].price)} {CURRENCY_MONEY.VND}</span>
            }
        </div>
    </div>
}
