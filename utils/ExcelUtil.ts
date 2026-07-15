import * as XLSX from 'xlsx';
import * as path from 'path';

export class ExcelUtil {

    static getSheetData<T>(filePath: string, sheetName: string):T[] {
        const absolutePath = path.resolve(process.cwd(), filePath);

        const workbook = XLSX.readFile(absolutePath);

        const worksheet = workbook.Sheets[sheetName];

        if (!worksheet) {
            throw new Error(`Sheet '${sheetName}' not found.`);
        }

        return XLSX.utils.sheet_to_json<T>(worksheet);
    }

}