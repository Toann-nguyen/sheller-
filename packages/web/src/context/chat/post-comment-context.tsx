import { CHAT_STATE, PostModel, TagModel } from 'core-model';
import { sChatSocketService } from 'core-service';
import { makeObservable, observable, runInAction } from 'mobx';
import { observer } from "mobx-react";
import React, { useContext, useEffect, useMemo, useState } from "react";

export class FilterPostCommentModel {
    @observable is_track: boolean = false;
    @observable keyword: string = "";
    @observable tags: TagModel[] = [];
    constructor() {
        makeObservable(this)
    }
}
export class DataPostComment {
    @observable list: PostModel[] = [];
    @observable page: number = 1;
    @observable pageSize: number = 15;
    @observable total?: number;
    @observable detailPost?: PostModel = undefined;
    @observable filter?: FilterPostCommentModel = new FilterPostCommentModel();
    @observable listDefault: PostModel[] = [];
    @observable isFullTag: boolean = true;

    constructor() {
        makeObservable(this)
    }
}

export class FilterPostCommentType {
    constructor() {
        makeObservable(this)
    }
}

export class PostCommentContextType {
    data?: DataPostComment;
}

export const PostCommentContext = React.createContext<PostCommentContextType>({
    data: undefined,
})

export function usePostCommentContext(): PostCommentContextType {
    return useContext(PostCommentContext)
}

interface IProviderProps {
    children: React.ReactNode;
}

export const PostCommentContextProvider = observer(({ children }: IProviderProps) => {
    const context = useProviderConversationContext();
    return (
        <PostCommentContext.Provider value={{ ...context }}>
            {children}
        </PostCommentContext.Provider>
    )
})

function useProviderConversationContext(): PostCommentContextType {
    const [data, setData] = useState<DataPostComment>(new DataPostComment())
    const fetchData = async () => {
        let params = {
            page: data.page,
            page_size: data.pageSize,
        }
        let res = await sChatSocketService.getPostsFacebook(params);
        if (res.status) {
            data.list = res.data
        }
    }

    // useEffect(() => {
    //     if (data.filter?.keyword && data.filter?.keyword.length > 0) {
    //         let lst: ConversationModel[] = [];
    //         for (let index = 0; index < data.list.length; index++) {
    //             const element = data.list[index];
    //             let user = element.users.find(x => x.sns_friend_id === element.sns_friend_id);
    //             let keyStr = JSON.parse(JSON.stringify(data.filter.keyword));
    //             if (user && user?.name) {
    //                 let fullName = JSON.parse(JSON.stringify(user.name));
    //                 if (CutSignOfVietNamese(fullName).includes(CutSignOfVietNamese(keyStr)))
    //                     lst.push(element);
    //             }
    //         }
    //         data.list = lst;
    //     } else {
    //         data.list = JSON.parse(JSON.stringify(data.listDefault));
    //     }
    //     if (data.filter?.tags && data.filter?.tags.length > 0) {
    //         let lstTemp: ConversationModel[] = [];
    //         for (let index = 0; index < data.list.length; index++) {
    //             const element = data.list[index];
    //             if (element.tags && element.tags.length > 0) {
    //                 const ids1 = data.filter?.tags.map(item => item.id);
    //                 const ids2 = element.tags.map(item => item.id);
    //                 const commonIds = ids1.filter(id => ids2.includes(id));
    //                 if (commonIds.length > 0) {
    //                     lstTemp.push(element);
    //                 }
    //             }
    //         }
    //         data.list = lstTemp;
    //     }
    // }, [data.filter?.keyword, data.filter?.tags])

    const getListPost = async () => {
        //     let lst = await getConversations();
        //     data.list = lst.filter(x => !x.lead_id && !x.customer_id).sort((a, b) => {
        //         const hasLatestMessageA = a.latest_message !== undefined && a.latest_message !== null;
        //         const hasLatestMessageB = b.latest_message !== undefined && b.latest_message !== null;
        //         if (hasLatestMessageA && !hasLatestMessageB) {
        //             return -1; // Đối tượng A có latest_message, B không có, A ở trên
        //         } else if (!hasLatestMessageA && hasLatestMessageB) {
        //             return 1; // Đ
        //         } else if (hasLatestMessageA && hasLatestMessageB) {
        //             // Cả hai đều có latest_message, sắp xếp theo created_at
        //             const dateA = moment(a.latest_message?.created_at).valueOf();
        //             const dateB = moment(b.latest_message?.created_at).valueOf();
        //             return dateB - dateA;
        //         } else {
        //             return 0; // Cả hai đều không có latest_message, không thay đổi thứ tự
        //         }
        //     });
        //     data.listDefault = JSON.parse(JSON.stringify(data.list));

    }

    const refresh = () => {
        runInAction(() => {
            data.list = [];
            data.page = 1;
            fetchData();
        })
    }

    useMemo(async () => {
        getListPost();
        if (sChatSocketService.state === CHAT_STATE.CONNECTED) {
            refresh();
        }
    }, [sChatSocketService.state])


    useEffect(() => {
        window.eventEmiter.on('refreshPost', refresh)
        return () => {
            window.eventEmiter.off('refreshPost', refresh)
        }
    }, [])

    return {
        data,
    }
}