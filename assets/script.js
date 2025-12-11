function checkValidation() {

  var Username = document.getElementById("username").value;
  var Mobile = document.getElementById("mobile").value;
  var Email = document.getElementById("email").value;
  var Password = document.getElementById("password").value;
  var ConfirmPassword = document.getElementById("confirm_password").value;

  if(Username == "" && Mobile == "" && Email == "" && Password == "" && ConfirmPassword == "") {
    alert("Please fill all the mandatory fields");
    return false;
  } else {
    document.getElementById("username_error").innerHTML = "";
    document.getElementById("mobile_error").innerHTML = "";
    document.getElementById("email_error").innerHTML = "";
    document.getElementById("password_error").innerHTML = "";
    document.getElementById("confirm_password_error").innerHTML = "";
  }
  if(Username == ''){
    document.getElementById("username_error").innerHTML = "Please enter your first name";
    document.getElementById("username_error").style.color = "red";
    document.getElementById("username_error").style.fontSize = "12px";
    
  }
  if(Mobile == ''){
    document.getElementById("mobile_error").innerHTML = "Please enter your mobile number";
    document.getElementById("mobile_error").style.color = "red";
    document.getElementById("mobile_error").style.fontSize = "12px";
  }
  if(Email === ''){
    document.getElementById("email_error").innerHTML = "Please enter your email";
    document.getElementById("email_error").style.color = "red";
    document.getElementById("email_error").style.fontSize = "12px";
  }
  if(Password == ''){
    document.getElementById("password_error").innerHTML = "Please enter your password";
    document.getElementById("password_error").style.color = "red";
    document.getElementById("password_error").style.fontSize = "12px";

  }
  if(ConfirmPassword == ''){
    document.getElementById("confirm_password_error").innerHTML = "Please enter your confirm password"; 
    document.getElementById("confirm_password_error").style.color = "red";
    document.getElementById("confirm_password_error").style.fontSize = "12px";
  }

  // if(Username != "" && Mobile != "" && Email != "" && Password != "" && ConfirmPassword != "") {
  //         if (Password.length != ConfirmPassword.length || Password != ConfirmPassword) {
  //           alert('Password does not match with confirm password!')
  //       } else {
  //           alert('Password match success!')
  //       }
  
  //   alert(" Form Submitted successfully!");
    
if (Password !== ConfirmPassword) {
      alert("❌ Password and Confirm Password do not match!");
      return false;   // STOP HERE, do not submit
  }

  // If everything is OK
  // alert("✅ Password Matched Successfully!");

  // Final submit message
  if(Username != "" && Mobile != "" && Email != "" && Password != "" && ConfirmPassword != ""){
  alert("🎉 Form Submitted Successfully!");
  return true;
  }

 }
  
