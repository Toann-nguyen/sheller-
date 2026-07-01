import { Spin } from "antd";
import classNames from "classnames";
import { ContactModel, CustomerModel, IPOS } from "core-model";
import { ContactAPI, CustomerAPI } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";

interface ItemStoreProps {
    item: IPOS;
}
export const ItemPeopleLive = observer(({ item }: ItemStoreProps) => {
    const [t] = useTranslation("camera-ai", { keyPrefix: "tracking" })
    const [itemPeopleView, setItemPeopleView] = useState<ContactModel | CustomerModel>();
    const { cameraAIStore } = useCoreStores();

    return <div className="px-3 pb-3 h-[354px] flex flex-row items-start justify-start">
        {cameraAIStore.faceDetectedPeoples.length > 0 ?
            <div className="w-full">
                <div className="flex flex-row flex-wrap gap-3 items-center">
                    {cameraAIStore.faceDetectedPeoples && cameraAIStore.faceDetectedPeoples?.map((obj, index) =>
                        <ItemView key={index} obj={obj} itemPeopleView={itemPeopleView} setItemPeopleView={setItemPeopleView} />
                    )}
                </div>
            </div>
            :
            <div className="h-[200px] w-full flex justify-center items-center">
                <span className="text-gray-700 text-lmd">{t('no_customer')}</span>
            </div>
        }
        {itemPeopleView &&
            <div className="w-[421px] h-full flex-none bg-platinum-50">
                <div className="h-6 w-full px-3 flex flex-row items-center justify-end">
                    <button onClick={() => setItemPeopleView(undefined)}>
                        <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                    </button>
                </div>
                <div>
                    <div className="px-3 pt-2 flex flex-row space-x-3">
                        {itemPeopleView.avatar_ids && itemPeopleView.avatar_ids.length > 0 &&
                            < ImageView id={itemPeopleView.avatar_ids[0]}
                                className="w-20 h-20 flex-none object-cover rounded-full"
                            />
                        }
                        <div className="flex flex-col space-y-1">
                            <span className="text-blue-600 font-medium text-llg">{itemPeopleView.fullname}</span>
                            <div className="flex flex-row text-gray-700 space-x-1">
                                <IconBase icon="call-outline" size={16} color={"currentColor"} />
                                <span className="text-lmd">{itemPeopleView.phone_number}</span>
                            </div>
                            <div className="flex flex-row text-gray-700 space-x-1">
                                <IconBase icon="mail-outline" size={16} color={"currentColor"} />
                                <span className="text-lmd">{itemPeopleView.email}</span>
                            </div>
                        </div>
                    </div>
                    <div className="px-3 mt-2">
                        <div className="flex flex-row items-center space-x-4">
                            <div className="flex flex-row text-gray-700 items-center space-x-1">
                                <IconBase icon="birthday-outline" size={16} color={"currentColor"} />
                                <span className="text-lmd">{moment(itemPeopleView.dob).format('DD/MM/YYYY')}</span>
                            </div>
                            <div className="flex flex-row text-gray-700 items-center space-x-1">
                                <IconBase icon="gender-outline" size={16} color={"currentColor"} />
                                <span className="text-lmd">Nam</span>
                            </div>
                        </div>
                        <div className="flex flex-row text-gray-700 items-center space-x-1">
                            <IconBase icon="bookmark-outline" size={16} color={"currentColor"} />
                            <span className="text-lmd">Du lịch</span>
                        </div>
                        <div className="flex flex-row text-gray-700 items-center space-x-1">
                            <span className="text-lmd">Khách hàng: Doanh nghiệp</span>
                        </div>
                        <div className="flex flex-row text-gray-700 items-center space-x-1">
                            <span className="text-lmd font-medium">Công ty cổ phần OWS Việt Nam</span>
                        </div>
                    </div>
                </div>
            </div>
        }
    </div >
})
interface ItemViewProps {
    obj: string;
    itemPeopleView?: any;
    setItemPeopleView?: (data?: ContactModel | CustomerModel) => void;
}
const ItemView = observer(({ obj, itemPeopleView, setItemPeopleView }: ItemViewProps) => {
    const [data, setData] = useState<ContactModel | CustomerModel>();
    useMemo(async () => {
        let res = await ContactAPI.listContact({
            face_id: obj,
            page: 1,
            page_size: 1
        });
        if (res.Status && res.Data.data.length > 0) {
            setData(res.Data.data[0])
        }
    }, [obj])

    useMemo(async () => {
        let res = await CustomerAPI.listCustomer({
            face_id: obj,
            page: 1,
            page_size: 1
        });
        if (res.Status && res.Data.data.length > 0) {
            setData(res.Data.data[0])
        }
    }, [obj])

    return <div className={classNames("relative w-[204px] h-[204px] cursor-pointer border-[2px] ",
        { "border-green-300": data?.id === itemPeopleView?.id },
        { "border-gray-200 hover:border-orange-300": itemPeopleView?.id !== itemPeopleView?.id },
    )}
        onClick={() => setItemPeopleView && setItemPeopleView(data)}
    >
        {!data?.id ?
            <div className="w-full h-full flex justify-center items-center">
                <Spin size="large" />
            </div>
            :
            <>
                {data.avatar_ids && data.avatar_ids?.length > 0 &&
                    <ImageView
                        id={data.avatar_ids[0]}
                        className="w-full h-full flex-none object-cover"
                    />
                }
                <div className="absolute h-6 flex justify-center items-center bottom-0 left-0 right-0 bg-[rgba(0,0,0,0.5)]">
                    <span className="text-white font-medium text-lmd">{data.fullname}</span>
                </div>
            </>
        }
    </div>
})