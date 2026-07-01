import classNames from "classnames";
import { IPOS } from "core-model";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AddPeopleUnknown } from "./add-people-unknown";

interface ItemStoreProps {
    item: IPOS;
}
export const ItemPeople = observer(({ item }: ItemStoreProps) => {
    const [t] = useTranslation("camera-ai", { keyPrefix: "tracking" })
    const { cameraAIStore } = useCoreStores();
    const [itemPeopleEdit, setItemPeopleEdit] = useState<any>();
    moment.updateLocale('vi', {
        relativeTime: {
            future: 'in %s',
            past: '%s',
            s: 'giây trước',
            ss: '%d giây',
            m: '1 phút',
            mm: '%d phút',
            h: '1 giờ',
            hh: '%d giờ',
            d: '1 ngày',
            dd: '%d ngày',
            M: '1 tháng',
            MM: '%d tháng',
            y: '1 năm',
            yy: '%d năm'
        }
    });
    return <>
        <div className="m-3 bg-gray-50 rounded">
            <div className="h-8 w-full border-b px-3 flex-none flex items-center">
                <span className="font-medium">{t("new_customer")}</span>
            </div>
            {cameraAIStore.unknownPeoples.length > 0 ?
                <div data-overlayscrollbars-initialize className="flex flex-row gap-x-6 px-3 h-28 items-center">
                    {cameraAIStore.unknownPeoples && cameraAIStore.unknownPeoples?.sort((a, b) => { return Number(a.timestamp) - Number(b.timestamp) }).map((obj, index) =>
                        <div key={index} onClick={() => setItemPeopleEdit(obj)} className={classNames("   border-[3px] flex flex-row justify-center rounded-full flex-none", {
                            " border-green-300": itemPeopleEdit?.unknownId === obj?.unknownId,
                            " border-gray-200 hover:border-orange-300": itemPeopleEdit?.unknownId !== obj?.unknownId,
                        })}>
                            <div className="rounded-full border-[2px] border-white overflow-hidden relative">
                                <img src={obj.image}
                                    className={classNames("w-24 h-24 flex-none object-cover rounded-full",
                                    )}
                                />
                                <div className="absolute bottom-0 self-center h-[18px] w-full flex flex-row justify-center items-center bg-[rgba(255,255,255,0.7)]">
                                    <span className="text-[10px] text-green-400 font-bold">{moment(moment.unix(Number(obj.timestamp))).fromNow()}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                :
                <div className="h-28 w-full flex justify-center items-center">
                    <span className="text-gray-700 text-lmd">{t('no_new_customer')}</span>
                </div>
            }
        </div >
        {itemPeopleEdit &&
            <AddPeopleUnknown itemPeopleEdit={itemPeopleEdit} close={() => setItemPeopleEdit(undefined)} />
        }
    </>
})