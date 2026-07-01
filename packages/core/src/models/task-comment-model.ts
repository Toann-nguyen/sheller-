import { makeObservable, observable } from "mobx";

export class TaskCommentModel {
    @observable id?: number = undefined
    @observable task_id?: number = undefined;
    @observable created_by_id?: number = undefined
    @observable created_by_name?: string = undefined
    @observable avatar_image_id?: number = undefined
    @observable created_at?: string = undefined
    @observable content?: string = undefined
    constructor() {
        makeObservable(this);
    }
}
