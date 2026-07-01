import { makeObservable, observable } from "mobx";

export class CommentModel {
    @observable id?: string = undefined;
    @observable from?: {
        id?: string,
        name?: string,
        avatar?: string,
    } = undefined;
    @observable comment_parent_id?: string = undefined;
    @observable sns_comment_id?: string = undefined;
    @observable sns_post_id?: string = undefined;
    @observable sns_parent_id?: string = undefined;
    @observable post_id?: string = undefined;
    @observable photo?: string = undefined;
    @observable account_id?: number = undefined;
    @observable app_id?: string = undefined;
    @observable timestamp?: number = undefined;
    @observable content?: string = undefined;
    @observable created_at?: Date = undefined;
    @observable reply_comments: CommentModel[] = [];
    @observable is_hide?: boolean = undefined;
    @observable conversation_id?: string = undefined;
    constructor() {
        makeObservable(this);
    }
}