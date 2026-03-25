import { LightningElement, wire, track } from 'lwc';
import getAccounts from '@salesforce/apex/AccountController.getAccounts';
import createAccount from '@salesforce/apex/AccountController.createAccount';
import { refreshApex } from '@salesforce/apex';

export default class AccountManager extends LightningElement {

    @track name = '';
    @track industry = '';
    @track accounts;

    wiredResult;

    @wire(getAccounts)
    wiredAccounts(result) {
        this.wiredResult = result;
        if (result.data) {
            this.accounts = result.data;
        }
    }

    handleNameChange(event) {
        this.name = event.target.value;
    }

    handleIndustryChange(event) {
        this.industry = event.target.value;
    }

    createAccount() {
        createAccount({ name: this.name, industry: this.industry })
            .then(() => {
                this.name = '';
                this.industry = '';
                return refreshApex(this.wiredResult);
            })
            .catch(error => {
                console.error(error);
            });
    }
}