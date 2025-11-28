import { LightningElement,track } from 'lwc';

export default class AssignmentTwo extends LightningElement {
    tasks=[];
    titleValue;
    priorityValue;
    @track options = [
        {label:"Low", value: "Low"},
        {label:"Medium",value:"Medium"},
        {label:"High",value:"High"}
    ];
    handleTitleChange(event){
        this.titleValue = event.target.value;
    }
    handlePriorityChange(event){
        this.priorityValue = event.target.value;
    }
    handleClick(){
        this.tasks = [
                ...this.tasks,
                { TaskTitle: this.titleValue, Priority: this.priorityValue }
            ];
            this.titleValue = '';
            this.priorityValue = '';
    }
}