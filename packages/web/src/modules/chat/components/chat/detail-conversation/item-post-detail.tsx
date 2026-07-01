import { MessageModel } from "core-model";
import { useTranslation } from "react-i18next";

interface ItemPostDetailProps {
    item: MessageModel;
}
export const ItemPostDetail = ({ item }: ItemPostDetailProps) => {
    const [t] = useTranslation('chat')
    let postDetail = JSON.parse(item.data_quote);
    return <div className="max-w-[484px] px-3 py-2 space-y-1 bg-gray-100 text-gray-900 rounded-[20px]">
        <div className="space-y-1 flex flex-col">
            <span className="text-llg font-medium">{postDetail.ads_context_data.ad_title}</span>
            <img src={postDetail.ads_context_data.photo_url}
                className="w-[400px]"
            />
        </div>
        <span onClick={() => window.open(postDetail.ads_context_data.post_url)}
            className="cursor-pointer text-blue-400 underline">{t("message_from_post")}</span>
    </div>
}