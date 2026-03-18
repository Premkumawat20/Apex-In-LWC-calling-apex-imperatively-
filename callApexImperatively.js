import { LightningElement } from 'lwc';
import GetAccountRec from '@salesforce/apex/Accountrecords.getAccountRecords'
export default class CallApexImperatively extends LightningElement {
        accounts;
        Handler(){
            GetAccountRec().then(result=>{
                
                this.accounts=result
                console.log(accounts)
                })
                .catch(error=>{
                    console.log(error);
                })
                
            };

            Disable(){
                this.accounts=null
                console.log('button disabled');
            }
        }
