import classNames from "classnames";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { PhotoView } from "react-photo-view";
import { Message } from "react-vrm-ws-connector";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IItemMessageProps {
    item: Message;
}

export const MyItemMessageImage = observer(({ item }: IItemMessageProps) => {
    const [t] = useTranslation("chat");
    if (item.fileInfos?.length === 1 && !item.fileInfos[0].mimeType.includes("image")) {
        return <>
            <div onClick={() => {
                if (item.fileInfos)
                    window.open(item.fileInfos[0].url, '_blank')
            }}
                className="cursor-pointer flex flex-row group2 items-center bg-gray-100 rounded-[20px] pr-3 mb-3">
                <div className="w-[48px] h-[48px] flex justify-center items-center">
                    <div className="w-8 h-8 flex-none rounded-full flex justify-center items-center bg-white">
                        <IconBase icon="file" size={20} color={Colors.gray[500]} />
                    </div>
                </div>
                <span className="text-gray-500 max-w-[300px] line-clamp-1 group2-hover:underline">{item.fileInfos[0].name}</span>
            </div>
        </>
    } else
        if (item.fileInfos?.length === 1)
            return <>
                <div className={classNames("overflow-hidden flex flex-col text-gray-900 max-w-[303px] mb-2",
                    // { "bg-red-100": item.status != MessageStatus.SUCCESS && item.status != MessageStatus.NEW }
                )}>
                    {/* {item.payload?.caption &&
                <span>{item.payload?.caption}</span>
            } */}
                    {item.fileInfos?.length === 1 &&
                        <div className="flex flex-row gap-2">
                            {item.fileInfos?.map((file, index) =>
                                <PhotoView key={Math.random()} src={file?.url}
                                    width={500}
                                    height={500}
                                >
                                    <img src={file?.url} className="max-w-[303px] rounded-[20px] bg-white" />
                                </PhotoView>
                            )}
                        </div>
                    }

                </div>
            </>
        else if (item.fileInfos && item.fileInfos?.length > 1) {
            return <>
                <div className=" flex flex-col relative mt-4 mb-2">

                    <PhotoView key={item.fileInfos[0].id} src={item.fileInfos[0]?.url}
                        width={500}
                        height={500}
                    >
                        <div className="w-[303px] h-[192px] rounded-[20px] z-20 right-0 absolute bg-white">
                            <img src={item.fileInfos[0]?.url} className="w-full h-full object-cover rounded-[20px]" />
                        </div>
                    </PhotoView>
                    <PhotoView key={item.fileInfos[1].id} src={item.fileInfos[1]?.url}
                        width={500}
                        height={500}
                    >
                        <div className="w-[303px] h-[192px] rounded-[20px] z-0 mt-4 mr-4 bg-white">
                            <img src={item.fileInfos[1]?.url} className="w-full h-full object-cover rounded-[20px]" />
                        </div>
                    </PhotoView>
                    {/* {item.payload?.caption &&
                <span className="">{item.payload?.caption}</span>
            } */}
                    {item.fileInfos.slice(2, item.fileInfos.length).map((file, index) =>
                        <PhotoView key={file.id} src={file?.url}
                            width={500}
                            height={500}
                        >
                            <div className="w-[303px] h-[192px] rounded-[20px] z-10 right-0 absolute invisible ">
                                <img src={file?.url} className="w-full h-full object-cover rounded-[20px]" />
                            </div>
                        </PhotoView>
                    )}

                </div>
            </>
        }
    return null;
})
