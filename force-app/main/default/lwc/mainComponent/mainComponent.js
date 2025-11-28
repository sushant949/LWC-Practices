import { LightningElement,api } from "lwc";
export default class MainComponent extends LightningElement {
	myName = 'Sushant Shukla';
    myProfession = 'Student';
    myEmail = 'sushantshukla622@gmail.com';
    myAddress = 'Hanskheda Road Para Lucknow';
    myPhone = '76xxxxxx93';
    mySummary = 'My name is Sushant . Currently I m pursuing Btech from BBBDITM';

    //Below is the public variable and public variable are created by using @api decorator
    @api greet = 'Thanks';
}