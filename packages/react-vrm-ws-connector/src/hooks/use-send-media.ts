import axios from 'axios';
import { omeetHttpClient } from '../services';
interface TypeSendMedia {
    presignedUpload: ({ userId, conversationId, files, }: { userId: string; conversationId: string; files: File[]; }) => Promise<{ data: Array<{ id: string; url: string }> }>;
    uploadFiles: (data: Array<{ id: string; url: string }>, files: File[]) => Promise<Array<string>>;
}
const useSendMedia = (): TypeSendMedia => {

    const presignedUpload = async ({ userId, conversationId, files, }: { userId: string; conversationId: string; files: File[]; }): Promise<{ data: Array<{ id: string; url: string }> }> => {
        let paths: any[] = [];
        files.forEach(element => {
            let temp = {
                type: 'conversation',
                conversationId,
                mimeType: element.type,
                name: element.name,
                sizeByte: element.size,
            }
            console.log('temp', temp)
            paths.push(temp)
        });

        let res = await omeetHttpClient?.post(`presigned-upload?userId=${userId}`, {
            paths: paths,
        });
        console.log('presignedUpload', res)
        return res;
    }

    const uploadFiles = async (
        data: Array<{ id: string; url: string }>,
        files: Array<File>
    ): Promise<Array<string>> => {
        if (data.length > 0) {
            try {
                const tempUploaded: Array<string> = [];
                for (let i = 0; i < data.length; i++) {
                    const { id, url } = data[i];
                    await upload(url, files[i]);
                    tempUploaded.push(id);
                }
                return tempUploaded;
            } catch (err) {
                console.log('Upload file to AWS error: ', err);
                return [];
            }
        }
        return [];
    };

    const upload = (url: string, file: File) => {
        return axios.put(url, file, {
            headers: {
                'Content-Type': file.type,
            },
        });
    };

    return {
        presignedUpload,
        uploadFiles,
    };
};

export default useSendMedia;
