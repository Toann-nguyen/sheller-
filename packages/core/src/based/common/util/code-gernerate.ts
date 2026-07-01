import moment from "moment";
import { baseUrl } from "../../servers";

interface ApiResponse {
    id: number;
    type: string;
    number_order: number;
    group_by: string;
}

export function generateCodeFromApiResponse(apiResponse: ApiResponse, length: number = 4): string {
    // Extract the necessary data
    const { type, number_order, group_by } = apiResponse;

    // Generate the number code with padding
    const number = (number_order + 1).toString().padStart(length, '0');

    // Format the date
    const formattedDate = moment().format('YYYYMMDD');

    // Generate the code
    const numberCode = `${type}${formattedDate}${number}`;

    return numberCode;
}

export const generateContractNumber = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are zero-based
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    const datePart = `${year}${month}${day}${hours}${minutes}${seconds}`;

    // Generate a random 4-digit number
    const randomPart = String(Math.floor(1000 + Math.random() * 9000));

    return `HD${datePart}${randomPart}`;
};
export const generateProductQuotetNumber = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are zero-based
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    const datePart = `${year}${month}${day}${hours}${minutes}${seconds}`;

    // Generate a random 4-digit number
    const randomPart = String(Math.floor(1000 + Math.random() * 9000));

    return `BG${datePart}${randomPart}`;
};

export const getImageViewUrl = (id: any) => {
    let url = baseUrl + "/api/v1/resources/view/" + id
    return url
}
