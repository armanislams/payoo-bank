document.getElementById('login-btn').addEventListener('click', function(e){
    e.preventDefault();
    const number = 8801864496041;
    const pin = 1234;
    const numberValue = document.getElementById('number').value;
    const mobileNumberValueConverted = parseInt(numberValue);

    const pinValue = document.getElementById('pin').value;
    const pinValueConverted = parseInt(pinValue);

    if(mobileNumberValueConverted === number && pinValueConverted === pin){
        window.location.href = "home.html";
    }
    else{
        alert('Login failed, Try Again');
    }

})