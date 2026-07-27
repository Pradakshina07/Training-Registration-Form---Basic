function checkDetails(){

let student=document.getElementById("student").value;
let email=document.getElementById("email").value;
let contact=document.getElementById("contact").value;
let training=document.getElementById("training").value;
let time=document.getElementById("time").value;
let pay=document.getElementById("pay").value;
let reason=document.getElementById("reason").value;

let mode=document.querySelector('input[name="class"]:checked');

if(student==""){
    alert("Enter Student Name");
}
else if(email==""){
    alert("Enter Email");
}
else if(contact==""){
    alert("Enter Contact Number");
}
else if(training==""){
    alert("Select Training");
}
else if(time==""){
    alert("Choose Duration");
}
else if(mode==null){
    alert("Select Class Mode");
}
else if(pay==""){
    alert("Select Payment Option");
}
else if(reason==""){
    alert("Enter Reason");
}
else{
    document.getElementById("output").innerHTML="Registration Completed Successfully!";
}
}