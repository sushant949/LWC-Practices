import { LightningElement,track } from 'lwc';

export default class InputExamples extends LightningElement {
    contactRec = {};
    @track salutationOptions = [
        {label:'Mr.',value:'Mr.'},
        {label:'Mrs.',value:'Mrs.'},
        {label:'Dr.',value:'Dr.'}
    ];
    handleChange(event){
        event.preventDefault();
        let element = event.target;
        let value = element.value;
        let name = element.name;
        this.contactRec[name] = value;
        
    }
    handleClick(event){
        
        let button = event.target;
        console.log(JSON.stringify(this.contactRec));
    }
}