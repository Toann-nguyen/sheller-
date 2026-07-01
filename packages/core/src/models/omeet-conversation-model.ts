export class OMEETConversationModel {
    id!: number;
    omeet_conversation_id!: string;
    name!: string;
    type!: number;
    users!: OMEETUser[];

}
class OMEETUser {
    id!: number;
    fullname!: string;
    meet_id!: string;
}


export class FileUploadMapping {
    file!: File;
    id?: string;
}