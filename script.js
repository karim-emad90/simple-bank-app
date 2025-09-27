
let balance = document.getElementById('balance');
let moneyValue = document.getElementById('moneyValue');
let initialBalance = 5000;
let totalBalance = 0;
let toggleButtonName = false;
let tarnsactions = [];

let tableData = document.querySelector('.tableData');

let showYourBalance = () => {
    balance.innerText = initialBalance.toString()+ 'EGP';
}

let confirmOperation = () => {
    let selectedRadio = document.querySelector(`input[name="operation"]:checked`);
    let selectedValue = selectedRadio.value;
    selectedRadio ? selectedValue : null;

    // balance.innerText = initialBalance.toString()+ 'EGP';

    if(selectedValue == 'deposit' && moneyValue.value > 0){
        totalBalance = +moneyValue.value + initialBalance;
        let newProcess = {
               priceBeforeBalance: initialBalance+'EGP',
               amount:moneyValue.value+'EGP',
               type: 'Deposit',
               priceAfterBalance: totalBalance+'EGP',
                  }

        tarnsactions.push(newProcess);
        initialBalance = totalBalance;
        balance.innerText = initialBalance.toString()+ 'EGP';
    
        newTransaction();
        moneyValue.value ='';
    }
    if(selectedValue == 'withdraw' && moneyValue.value > 0 && initialBalance >= moneyValue.value){
        totalBalance = initialBalance - moneyValue.value;

        let newProcess = {
               priceBeforeBalance:initialBalance+'EGP',
               amount:moneyValue.value+'EGP',
               type: 'Withdraw',
               priceAfterBalance: totalBalance+'EGP',
                  }
    
        tarnsactions.push(newProcess);
        initialBalance = totalBalance;
        balance.innerText = initialBalance.toString()+ 'EGP';
    
        newTransaction();
        moneyValue.value ='';
                }
         
        

        
    }

    
 


let newTransaction = () => {
    tableData.innerHTML = '';

  tarnsactions.forEach((item,index) => {
    
         let row = `<tr>
                    <td>${index + 1}</td>
                    <td>${item.priceBeforeBalance}</td>
                    <td>${item.amount}</td>
                    <td>${item.type}</td>
                    <td>${item.priceAfterBalance}</td>
             </tr>` 
           tableData.innerHTML += row;
        })
     
    
}

let showTransactionHistory = () => {
    let transactionTable = document.querySelector('table');
    let transactionBtn = document.querySelector('.transactionBtn');
    if(transactionBtn.textContent == 'Show Transactions'){
        transactionBtn.textContent = 'Hide Tarnsactions';
        transactionTable.style.display = 'block';

        
        
        
    }else{
        transactionBtn.textContent = 'Show Transactions';
        transactionTable.style.display = 'none';
    }


}