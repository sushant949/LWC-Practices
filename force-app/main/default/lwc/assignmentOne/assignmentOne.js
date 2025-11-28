import { LightningElement, track } from "lwc";
export default class AssignmentOne extends LightningElement {
	@track text = ' ';
    buttonOne(){
        this.text = 'Button 1 was clicked';
    }
    buttonTwo(){
        this.text = 'Button 2 was clicked';
    }
      @track  options = [
            { label: 'Pictures', value: 'pictures' },
            { label: 'Music', value: 'music' },
            { label: 'Text', value: 'text' },
            { label: 'Videos', value: 'videos' }
        
    ];
    
}