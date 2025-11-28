import { api, LightningElement } from 'lwc';

export default class GetterAndSetter extends LightningElement {
    name = "Sushant Shukla";
    @api 
    get changeName(){
        return this.name;
    }
    set changeName(value){
        this.name=value;
    }
    
    handleClick(event){
        event.preventDefault();
        this.name = "Vansh Shukla";
    }
}