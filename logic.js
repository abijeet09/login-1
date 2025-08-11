function emailSend(){

	var userName = document.getElementById('name').value;
	var phone = document.getElementById('phone').value;
	var email = document.getElementById('email').value;

	var messageBody = "Name " + userName +
	"<br/> Phone " + phone +
	"<br/> Email " + email;
	Email.send({
    Host : "smtp.elasticemail.com",
    Username : "abijeetgorai906@gmail.com",
    Password : "FF1CC38EAAC930C2E5AE79CF7ADD1B89DEFE",
    To : 'abijeet0000@gmail.com',
    From : "abijeetgorai906@gmail.com",
    Subject : "This is the subject",
    Body : messageBody
}).then(
  message => {
  	if(message=='OK'){
        swal("Error", "You clicked the button!", "error");
  	}
  	else{
          swal("Secussful", "You clicked the button!", "success");
  	}
  }
);
}