import { makeObservable, observable, runInAction } from "mobx";
import PQueue from 'p-queue';
import { v4 as uuidv4 } from 'uuid';

export interface IProcessJob<T> {
    title: string;
    file: File;
    process(controller?: XMLHttpRequest, progress?: (percent: number) => void): Promise<T>;
}

export interface IJob {
    id: string;
    progress: number;
    status: "new" | "success" | "processing" | 'error';
    controller: XMLHttpRequest;
    file: File;
    job: any;
    showProcessUpload?: boolean;
}
class UploadProcessService {
    @observable
    visible: boolean = false;
    @observable dataJob: IJob[] = []
    @observable queue: PQueue; 
    constructor() {
        makeObservable(this);
        this.queue = new PQueue({ concurrency: 1 }); 
    }

    get file_pending_upload() {
        return this.dataJob.filter(x => x.progress !== 100).length > 0
    }

    async removeJob(id) {
        let job = this.dataJob.find(x => x.id === id);
        if (job) {
            job.controller.abort();
        }
        runInAction(() => {
            this.dataJob = this.dataJob.filter(x => x.id !== id)
        })
    }

    async show() {
        runInAction(() => {
            this.visible = true;
        })
    }

    async autoClose() {
        runInAction(() => {
            this.visible = false;
            // console.log('this.dataJob', this.dataJob)
            this.dataJob = this.dataJob.filter(x => x.showProcessUpload !== true);
            // this.queue.clear();
            // this.queue = new PQueue({ concurrency: 1 });
        })
    }

    async doJob<T>(job: IProcessJob<T>, showProcessUpload?: boolean, idMaping?: string): Promise<T> {
        // if (showProcessUpload)
        //     this.show();
        var controller = new XMLHttpRequest();
        let id: string = idMaping || uuidv4();
        runInAction(() => {
            this.dataJob.push({
                id,
                file: job.file,
                progress: 0,
                status: "new",
                controller,
                job: job,
                showProcessUpload: showProcessUpload,
            });
        })
        return new Promise((resolve, reject) => {
            this.queue.add(() => this.doJobInternal(id, job, resolve, reject)) 
        })
    }

    async doJobInternal<T>(id: string, job: IProcessJob<T>, resolve, reject): Promise<T | undefined> {
        //show process with job.title
        try {
            const itemFinish = this.dataJob.find(x => x.id === id);
            let res: any = await job.process(itemFinish?.controller, (percent: number) => {
                // console.log("itemFinish", itemFinish)
                if (itemFinish) {
                    runInAction(() => {
                        if (percent < 101) {
                            itemFinish.progress = percent;
                        }
                    })
                    if (percent === 101) {
                        itemFinish.status = "success";
                    }
                    if (itemFinish.progress === -4) {
                        runInAction(() => {
                            itemFinish.status = "error";
                        })
                    }
                }
            });
            if (!res && itemFinish) {
                if (itemFinish.progress === -1)
                    runInAction(() => {
                        itemFinish.status = "error";
                    })
                // if (itemFinish.progress === -2)
                //     runInAction(() => {
                //         itemFinish.status = "duplicate";
                //     })
                // if (itemFinish.progress === -4)
                //     runInAction(() => {
                //         itemFinish.status = "limit_storage";
                //     })
                resolve(undefined);
                return undefined;
            }

            if (res) {
                if (itemFinish) {
                    itemFinish.progress = 100;
                    runInAction(() => {
                        itemFinish.progress = 100;
                        itemFinish.status = "success";
                    })
                    resolve(res);
                    return res;
                }
                // const listener = (data) => {
                //     const { id, status } = data
                //     if (id === res.id) {
                //         if (itemFinish?.status === 'cancel') {
                //             socketService.unregisterHandle(PubsubMessageType.STORAGE_OBJECT_CHANGED, listener)
                //             resolve(undefined);
                //             return undefined;
                //         }

                //         if (status === "ready") {
                //             runInAction(() => {
                //                 itemFinish!.progress = 100;
                //                 itemFinish!.status = "success";
                //             })

                //             resolve(res);
                //             socketService.unregisterHandle(PubsubMessageType.STORAGE_OBJECT_CHANGED, listener)
                //             return res;
                //         } else if (status === 'error') {
                //             runInAction(() => {
                //                 itemFinish!.progress === -3
                //                 itemFinish!.status = "convert_fail";
                //             })
                //             resolve(undefined)
                //             socketService.unregisterHandle(PubsubMessageType.STORAGE_OBJECT_CHANGED, listener)
                //             return undefined;
                //         } else {
                //             runInAction(() => {
                //                 itemFinish!.progress = 100;
                //                 itemFinish!.status = "processing";
                //             })
                //         }
                //     }
                // }
                // socketService.registerHandle(PubsubMessageType.STORAGE_OBJECT_CHANGED, listener)
            }
            return res;
        } catch (error) {
            console.log('error', error)
            resolve(undefined)
            return undefined;
        }
    }
}

export const uploadProcessService = new UploadProcessService();