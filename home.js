const validPin = 1234;
const transactionData = [];

// shared input
function getInputValueNumber(id){
    return parseInt(document.getElementById(id).value);
}
function getInputValue(id){
    console.log(document.getElementById(id).value);
    return document.getElementById(id).value;
}
function getInnerText(id){
    return parseInt(document.getElementById(id).innerText);
}

function setInnerText(value){
    return document.getElementById('available-balance').innerText = value;
}
// handleToggle
function handleToggle(id) {
    const forms = document.getElementsByClassName("forms")
    for (const form of forms){
        form.style.display = "none";
    }
    document.getElementById(id).style.display = 'block';
}
// border on click
function border(id){
    const formsBtn = document.getElementsByClassName("forms-div");
    for (const btn of formsBtn){
        btn.classList.remove("border-2","border-green-300","bg-[#e6f1fe]");
    }
    document.getElementById(id).classList.add("border-2","border-green-300","bg-[#e6f1fe]");
}
// add money
    document.getElementById('add-money-btn').addEventListener('click', function(e){
    e.preventDefault();
    document.getElementById('add-money-section').style.display = 'block';
    const accountNumber = getInputValue('bank-account-number');
    const amountToAdd = getInputValueNumber('amount-to-add');
    const pin = getInputValueNumber('pin');
    const availableBalance = getInnerText('available-balance');
    if(accountNumber.length !== 11){
        alert('Account number must be 11 digits');
        return;
    }
    if(pin.valueOf() !=validPin){
        alert('Invalid Pin');
        return;
    }
    if(amountToAdd <=0){
        alert('Invalid Amount');
        return;
    }
    const newBalance = availableBalance + amountToAdd;
    setInnerText(newBalance);

    const data = {
        name: 'Add Money',
        date: new Date().toLocaleString(),
    }
    transactionData.push(data);
})

// cashout
document.getElementById('withdrawbtn').addEventListener('click', function(e){
    e.preventDefault();
    document.getElementById('cash-out-section').style.display = 'block';
    const accountNumber = document.getElementById('agent-number').value;
    const amountToWithdraw = parseInt(document.getElementById('amount-to-withdraw').value);
    const pin = document.getElementById('withdraw-pin').value;
    const availableBalance = parseInt(document.getElementById('available-balance').innerText);
    if(accountNumber.length !== 11){
        alert('Account number must be 11 digits');
        return;
    }
    if(pin !=validPin){
        alert('Invalid Pin');
        return;
    }
    if(amountToWithdraw > availableBalance || amountToWithdraw <=0){
        alert('Insufficient Balance');
        return;
    }   
    const newBalance = availableBalance - amountToWithdraw;
    setInnerText(newBalance);

    const data = {
        name: 'Cash Out',
        date: new Date().toLocaleString(),
    }
    transactionData.push(data);
})


// transfer money
document.getElementById('send-money-btn').addEventListener('click', function(e){
    e.preventDefault();
    document.getElementById('transfer-money-section').style.display = 'block';
    const accountNumber = document.getElementById('user-number').value;
    const amountToTransfer = parseInt(document.getElementById('amount-to-transfer').value);
    const pin = document.getElementById('transfer-pin').value;
    const availableBalance = parseInt(document.getElementById('available-balance').innerText);
    if(accountNumber.length !== 11){
        alert('Account number must be 11 digits');
        return;
    }
    if(pin !=validPin){
        alert('Invalid Pin');
        return;
    }
    if(amountToTransfer > availableBalance || amountToTransfer <=0){
        alert('Insufficient Balance');
        return;
    }   
    const newBalance = availableBalance - amountToTransfer;
    setInnerText(newBalance);

    const data = {
        name: 'Transfer',
        date: new Date().toLocaleString(),
    }
    transactionData.push(data);
})

// get bonus
    document.getElementById('bonus-btn').addEventListener('click', function(e){
    e.preventDefault();
    document.getElementById('get-bonus-section').style.display = 'block';
    const bonusCode = 1000;
    const bonus = getInputValueNumber('bonus-code');
    const availableBalance = getInnerText('available-balance');
    if(bonus !== bonusCode){
        alert('Invalid Bonus Code');
        return;
    }
    const newBalance = availableBalance + bonus;
    setInnerText(newBalance);

    const data = {
        name: 'Get Bonus',
        date: new Date().toLocaleString(),
    }
    transactionData.push(data);
    alert('Bonus added successfully');  
})

// pay bill
document.getElementById('paynow-btn').addEventListener('click', function(e){
    e.preventDefault();
    const accountNumber = document.getElementById('biller-account-number').value;
    const amountToPay = parseInt(document.getElementById('amount-to-pay').value);
    const pin = document.getElementById('bill-pin').value;
    const availableBalance = parseInt(document.getElementById('available-balance').innerText);
    if(accountNumber.length !== 11){
        alert('Account number must be 11 digits');
        return;
    }
    if(pin !=validPin){
        alert('Invalid Pin');
        return;
    }
    if(amountToPay > availableBalance || amountToPay <=0){
        alert('Insufficient Balance');
        return;
    }   
    const newBalance = availableBalance - amountToPay;
    setInnerText(newBalance);

    const data = {
        name: 'Pay Bill',
        date: new Date().toLocaleString(),
    }
    transactionData.push(data);
})

// logoutbtn
document.getElementById('btn-logout').addEventListener('click', function() {
        alert('Logged out successfully');
        window.location.href = './index.html';
    });
// toggling

document.getElementById('add-money-div').addEventListener('click', function() {
    handleToggle('add-money-section');
    border('add-money-div');
}); 
document.getElementById('cashout-div').addEventListener('click', function() {
    handleToggle('cash-out-section');
    border('cashout-div');
}); 

document.getElementById('transfer-money-div').addEventListener('click', function() {
    handleToggle('transfer-money-section');
    border('transfer-money-div');
}); 
document.getElementById('get-bonus-div').addEventListener('click', function() {
    handleToggle('get-bonus-section');
    border('get-bonus-div');
}); 
document.getElementById('pay-bill-div').addEventListener('click', function() {
    handleToggle('paybill-section');
    border('pay-bill-div');
});
 
document.getElementById('transaction-div').addEventListener('click', function() {
    handleToggle('transaction-section');
    border('transaction-div');
}); 
document.getElementById('transaction-div').addEventListener('click', function() {
    const transactionCards = document.getElementById('transaction-cards');
    transactionCards.innerHTML = '';
    for (const data of transactionData){
        const div = document.createElement('div');
        div.innerHTML = `
        <div class="flex justify-between items-center bg-white p-4 rounded-lg max-w-lg mx-auto mt-3">
            <div>
                <div>
                    <div class="flex items-center gap-4 bg-white p-4 rounded-lg max-w-lg mx-auto">
                        <img class="bg-[#f4f5f7] p-2 rounded-full" src="assets/wallet1.png" alt="">
                        <div>
                            <h3>${data.name}</h3>
                            <p>${data.date}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <i class="fa-solid fa-ellipsis-vertical"></i>
            </div>
            </div>
        `;
        transactionCards.appendChild(div);
    }
});