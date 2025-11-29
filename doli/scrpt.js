function saad() {
    
     let name = document.getElementById("name").value.trim();
     let email = document.getElementById("email").value.trim();
     let mobile = document.getElementById("mobile").value.trim();
     let message = document.getElementById("message").value.trim();
     

      if(name === "") {
          alert("Please enter your name");
          return false;
      }
      if(email === "") {
        alert("Please enter your email");
        return false;
    }
    if(mobile === "") {
        alert("Please enter your mobile number");
        return false;
    }
    if(message === "") {
        alert("Please enter your message");
        return false;
    }

    alert("Form Submitted Successfully . My team will call you within 24 hours.");
    return true;
    
}

function joinAlert() {

    alert("You Select Basic Plan.");
    alert("Thank you for joinning.");
}


function joinAlert1() {

    alert("You Select Standard Plan.");
    alert("Thank you for joinning.");
}


function joinAlert2() {

    alert("You Select Premium Plan.");
    alert("Thank you for joinning.");
}

