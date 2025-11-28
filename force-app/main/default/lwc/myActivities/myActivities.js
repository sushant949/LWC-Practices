import { LightningElement } from 'lwc';

export default class MyActivities extends LightningElement {
    tom = false;
    jerry = false;
    tomImage(){
        this.tom = true;
        this.jerry = false;
    }
    jerryImage(){
        this.jerry = true;
        this.tom = false;
    }
}