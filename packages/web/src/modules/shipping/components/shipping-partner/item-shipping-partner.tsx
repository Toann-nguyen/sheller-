import classNames from "classnames";
import { ShippingPartnerModel } from "core-model";
import { ShippingPartnerContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase, ImageView } from "web-components";

interface IProps {
    item: ShippingPartnerModel
    context: any

}

export const ItemShippingPartner = observer(({ item, context }: IProps) => {
    const divRef = useRef<HTMLDivElement>(null);
    const [t, i18n, ready] = useTranslation("shipping", { keyPrefix: "_shipping_partner" })
    const { dataView, setCreate, onDelete, setItemUpdate, } = useContext(context) as ShippingPartnerContextType;
    let isHidden = dataView.length > 0;
    return (
        <div
            ref={divRef}
            className={classNames(' flex flex-row group2', { ' w-[440px]': isHidden }, { ' w-full': !isHidden })}
        >
            {isHidden ? (
                <div> Not data</div>
            ) : (
                <div className="hover:bg-gray-50 border-b justify-between w-full py-3 px-3 flex  items-center">
                    <div className="flex">
                        <div className="w-[109px] h-11 rounded-sm items-center justify-center ">
                            {item.image_ids && item.image_ids.length > 0 ?
                                <ImageView id={item.image_ids[0]} className=' object-contain w-[100px] h-[46px]' />
                                :
                                <img src={'/images/app/logo.png'} className=' object-cover' />
                            }

                        </div>
                        <div className="px-2 w-96">
                            <span className="font-medium">{item.name} ({t('mst')}: {item.tax_code} )</span>
                            <span className="block text-lxs">{item.owner_name}</span>
                        </div>
                    </div>
                    <div className="flex flex-col text-md w-72 justify-between">
                        <span><IconBase icon="profile-outline" size={12} /> {t("deliverer")}: {item.contact_name}</span>
                        <span><IconBase icon="call-outline" size={12} /> {t("phone_number")}:{item.phone_number}</span>
                    </div>
                    <div className='items-center justify-center invisible group2-hover:visible'>
                        <ButtonBase
                            size="xs"
                            iconLeft='describe-outline'
                            label={t('edit') || ''}
                            onClick={() => {
                                setItemUpdate(item)
                                setCreate(true)
                            }}
                        />
                    </div>
                    <span className="text-lmd text-center " > {item.is_integrated == 0 ? t("integrated") : t("not_integrated_yet")}</span>
                    <div className=" hover:text-red-400 text-gray-400" onClick={() => onDelete && onDelete(item)}>
                        <IconBase color="currentColor" icon="delete-outline" size={16} />
                    </div>

                </div>
            )}

        </div>
    )

})