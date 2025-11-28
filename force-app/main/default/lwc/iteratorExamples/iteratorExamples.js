import { LightningElement, track } from "lwc";
export default class IteratorExamples extends LightningElement {
	@track user =[
        {name:'Shikhar Tripathi',email:'tripathiinfo@gmail.com'},
        {name:'Sachindra',email:'sachindra@gmail.com'},
        {name:'Aditya',email:'contact@aditya@gmail.com'},
        {name:'Ashutosh',email:'info@gmail.com'},
        {name:'Vedant',email:'vedant@gmail.com'},
        {name:'Utkarsh',email:'utg@gmail.com'},
        {name:'Shrey',email:'shrey@gmail.com'},
        {name:'Abhishek',email:'abhi@gmail.com'}
    ];

    addUsers(){
        //Adds the users when Add user button gets clicked
        this.user.push({name:'Shivam',email:'shivam@gmail.com'});
        this.user.push({name:'Himanshu',email:'Himanshu@gmail.com'});
    }
}