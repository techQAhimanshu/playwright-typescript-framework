import { ExcelUtil } from '../utils/ExcelUtil';
import { RegistrationData } from '../types/RegistrationData';

export class RegistrationDataProvider {

    static getRegistrationData(): RegistrationData[] {

        return ExcelUtil.getSheetData<RegistrationData>(
            './test-data/excel/TestData.xlsx',
            'Registration'
        );

    }

}