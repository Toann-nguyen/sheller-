import { ResourceAPI } from "../../../based/servers";

export interface IProcessJob<T> {
    title: string;
    process(controller?: XMLHttpRequest, progress?: (percent: number) => void): Promise<T>;
}

export interface Storage2PrepareOutput {
    upload_url: string;
}

export class UploadFileCase implements IProcessJob<Storage2PrepareOutput> {
    private metaData: any = {}
    get title(): string {
        return this.name;
    }
    get file(): File {
        return this.file_temp;
    }

    constructor(private file_temp: File, private name: string) {
    }

    async process(controller: XMLHttpRequest, progress): Promise<any> {
        try {
            const prepare_res = await ResourceAPI.prepare({
                mimetype: this.file_temp.type,
                name: this.name,
            });

            if (!prepare_res.Status) {
                progress(-1)
                return;
            }
            let formData = new FormData();
            formData.append("file", this.file);

            let upload_url = prepare_res.Data.data.upload_url;
            progress(0);
            function fetchWapper(url: string, opts: any = {}, onProgress) {
                return new Promise((res, rej) => {
                    // var controller = new XMLHttpRequest();
                    controller.open(opts.method || 'get', url);
                    for (var k in opts.headers || {})
                        controller.setRequestHeader(k, opts.headers[k]);
                    //TODO fixing cast    
                    controller.onload = ((e) => res((e.target as any).responseText)) as any;
                    controller.onerror = (e) => {
                        rej()
                    };
                    controller.onabort = () => {
                        rej()
                    }
                    if (controller.upload && onProgress) {
                        controller.upload.onprogress = onProgress;
                    }
                    controller.send(opts.body);
                });
            }
            try {
                let process = 0;
                const response: any = await fetchWapper(upload_url, { method: "POST", body: formData }, (e: any) => {
                    const percent = e.loaded / e.total;
                    if (process < 100)
                        progress(Math.round(percent * 100))
                    if (Math.round(percent * 100) === 100) {
                        progress(101)
                    }

                })
                const res = JSON.parse(response)
                if (res.status) {
                    progress(102);
                    return res.data;
                } else {
                    progress(-1);
                    return undefined;
                }
            } catch (e) {
                console.log('e1111', e)
                progress(-1);
                return undefined;
            }
        } catch (e: any) {
            console.log('e2222', e)
            // if (e.message === 'STORAGE_NO_SPACE_LEFT') {
            //     progress(-4);
            //     throw new Error('STORAGE_NO_SPACE_LEFT');
            // }
            // if (e.message === "OBJECT_ALREADY_EXISTED") {
            //     progress(-2);
            //     return undefined;
            // }
            progress(-1);
            return undefined;
        }
    }
}