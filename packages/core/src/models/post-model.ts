import { makeObservable } from "mobx";
import { CommentModel } from "./comment-model";

export class PostModel {
    id?: string = undefined;
    from?: {
        id?: string,
        name?: string,
        avatar?: string,
    } = undefined;
    sns_post_id?: string = undefined;
    photo?: string = undefined;
    account_id?: number = undefined;
    app_id?: string = undefined;
    timestamp?: number = undefined;
    content?: string = undefined;
    created_at?: Date = undefined;
    latest_comment?: CommentModel = undefined;
    constructor() {
        makeObservable(this);
    }
}