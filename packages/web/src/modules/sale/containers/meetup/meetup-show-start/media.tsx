import { useProviderMeetupShowStartContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { AudioView, IconBase, ImageView } from "web-components";

export const MediaMeetupStart = observer(() => {
    const { data } = useProviderMeetupShowStartContext();
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'care_offline_contact' });


    return <div className="w-full flex flex-col pt-5">
        <span className=" pb-3 font-medium">{t("media")}</span>
        <div className="flex flex-row overflow-y-auto py-3 gap-x-2">
            {data.media.filter((x) => x.type === "image").map((item) =>
                <ImageView id={item.id} className="w-[100px] h-[100px] border" />
            )}
        </div>
        <div className="flex flex-col space-y-1">
            {data.media.filter((x) => x.type === "record").map((item) =>
                <div key={item.id} className="flex flex-row space-x-2">
                    <AudioView id={item.id} />
                    <button
                        disabled={data.status}
                        onClick={() => data.media = data.media.filter(x => x.id != item.id)}
                    >
                        <IconBase icon="delete-outline" color={Colors.gray[500]} size={20} />
                    </button>
                </div>
            )}
        </div>
    </div>
})