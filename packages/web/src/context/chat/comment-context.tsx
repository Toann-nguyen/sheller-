import { CHAT_STATE, CommentModel, PostModel, TagModel } from 'core-model';
import { SocketAPI, sChatSocketService } from 'core-service';
import { makeObservable, observable, runInAction } from 'mobx';
import { observer } from "mobx-react";
import React, { useCallback, useContext, useEffect, useMemo, useState } from "react";

export class FilterCommentModel {
    @observable is_track: boolean = false;
    @observable keyword: string = "";
    @observable tags: TagModel[] = [];
    constructor() {
        makeObservable(this)
    }
}
export class DataComment {
    @observable list: CommentModel[] = [];
    @observable page: number = 1;
    @observable pageSize: number = 15;
    @observable total?: number;
    @observable filter?: FilterCommentModel = new FilterCommentModel();
    @observable listDefault: PostModel[] = [];
    @observable isFullTag: boolean = true;

    constructor() {
        makeObservable(this)
    }
}

export class FilterCommentType {
    constructor() {
        makeObservable(this)
    }
}

export class CommentContextType {
    data?: DataComment;
    uploadFile!: (files: File[]) => Promise<any>;
    sendComment!: (param) => Promise<any>;
    toggleHideComment!: (param) => Promise<any>;
}

export const CommentContext = React.createContext<CommentContextType>({
    data: undefined,
    uploadFile: (param) => Promise.resolve(),
    sendComment: (param) => Promise.resolve(),
    toggleHideComment: (param) => Promise.resolve(),
})

export function useCommentContext(): CommentContextType {
    return useContext(CommentContext)
}

interface IProviderProps {
    children: React.ReactNode;
    postId?: string;
}

export const CommentContextProvider = observer(({ children, postId }: IProviderProps) => {
    const context = useProviderCommentContext(postId);
    return (
        <CommentContext.Provider value={{ ...context }}>
            {children}
        </CommentContext.Provider>
    )
})

function useProviderCommentContext(postId): CommentContextType {
    const [data, setData] = useState<DataComment>(new DataComment())
    const fetchData = async () => {
        let params = {
            page: data.page,
            page_size: data.pageSize,
            post_id: postId,
        }
        let res = await sChatSocketService.getComment(params);
        if (res.status) {
            data.list = res.data
        }
    }

    const getListComment = useCallback(async () => {

    }, [postId])

    const refresh = () => {
        runInAction(() => {
            data.list = [];
            data.page = 1;
            fetchData();
        })
    }

    useMemo(async () => {
        getListComment();
        if (sChatSocketService.state === CHAT_STATE.CONNECTED) {
            refresh();
        }
    }, [sChatSocketService.state, postId])


    const uploadFile = async (files: File[]) => {
        let formData = new FormData();
        if (files) {
            for (const key in files) {
                const element = files[key];
                if (element)
                    formData.append("file", element);
            }
        }
        let res = await SocketAPI.uploadFile(formData);
        return res;
    }

    const sendComment = async (params) => {
        let res = await sChatSocketService.sendComment(params);
        if (res.status) {
        }
    }

    const toggleHideComment = async (params) => {
        let res = await sChatSocketService.hideComment(params);
        if (res.status) {
        }
    }

    const updateComment = (res) => {
        let itemUpdate = data.list.find(x => x.id === res.id);
        if (itemUpdate) {
            itemUpdate.reply_comments = res.reply_comments;
            itemUpdate.is_hide = res.is_hide;
        } else {
            data.list = [res, ...data.list];
        }
    }

    useEffect(() => {
        window.eventEmiter.on('refreshComment', (res) => updateComment(res))
        return () => {
            window.eventEmiter.off('refreshComment', (res) => updateComment(res))
        }
    }, [])

    return {
        data,
        uploadFile,
        sendComment,
        toggleHideComment,
    }
}