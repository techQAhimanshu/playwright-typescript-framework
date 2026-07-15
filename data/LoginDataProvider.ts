import { ExcelUtil } from '../utils/ExcelUtil';
import { LoginData } from '../types/LoginData';

export class LoginDataProvider {

    static getLoginData(): LoginData[] {

        return ExcelUtil.getSheetData<LoginData>(
            './test-data/excel/TestData.xlsx',
            'Login'
        );

    }

}