import { ExcelUtil } from '../utils/ExcelUtil';
import { ContactUsData } from '../types/ContactUsData';

export class ContactUsDataProvider {

    static getContactUsData(): ContactUsData[] {

        return ExcelUtil.getSheetData<ContactUsData>(
            './test-data/excel/TestData.xlsx',
            'ContactUs'
        );

    }

}