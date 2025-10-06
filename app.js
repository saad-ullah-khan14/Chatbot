var list = document.getElementById("list")
var typing = document.getElementById("typing")
function message(){
     document.getElementById("popup").style.display = "block";
      document.getElementById("text");}
      function sendmessage(){
        if(event.keyCode===13){
            var elem=event.target;
        
               list.innerHTML +="<img src='user.png' width='30' height='30' Style= border-radius:20px; border=solid black>:<br><br>"+ elem.value +"<br>" 
    typing.style.display = 'block'   
    if(["hey","hi","hello","?","."].indexOf(elem.value.toLowerCase())!==-1){
        setTimeout(function(){
            list.innerHTML +="<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>: Hello! How can I assist you today?<br>"
            typing.style.display = 'none'

        },2000)
         setTimeout(function(){
            list.innerHTML +="<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>:Select an option, what do you want?<br>"
            typing.style.display = 'none'

        },3000)
        setTimeout(function(){
            list.innerHTML +="<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>:<br>option A: Order Pizza <br> option B: what Flavour do you have <br> option C: Which of your flavors sells the most?<br> option D:Do you have any special offers or discounts available?<br> option E: Nothing <br>"
            
            typing.style.display = 'none'

        },4000)}

       else if(elem.value=="a" || elem.value=="A"){
            setTimeout(function(){
                list.innerHTML +="<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>: Which pizza would you like to order?<br>"
                
                typing.style.display = 'none'},2000)
                 setTimeout(function(){
                list.innerHTML +="<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>: 1.Small Pizza <br> 2.Medium Pizza <br> 3.Large Pizza <br>"
                typing.style.display = 'none '},3000)}
         else if(elem.value=="1"){
                    setTimeout(function(){
                        list.innerHTML +="<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>: Your Small Pizza will be delivered to you in 30 minutes. Your totalBill is 500Rs<br>"
                        typing.style.display = 'none'},2000)
                        setTimeout(function(){
                        list.innerHTML +="<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>: Thank you for ordering from us! Have a great day!<br>"
                        typing.style.display = 'none'},3000)
                    
      }
     else if(elem.value=="2"){
        setTimeout(function(){
            list.innerHTML +="<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>: Your Medium Pizza will be delivered to you in 30 minutes. Your totalBill is 800Rs <br>"
            typing.style.display = 'none'},4000)
            setTimeout(function(){
            list.innerHTML +="<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>: Thank you for ordering from us! Have a great day! <br>"
            typing.style.display = 'none'},3000)
    
        }
        else if(elem.value=="3"){
            setTimeout(function(){
                list.innerHTML +="<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>: Your Large Pizza will be delivered to you in 30 minutes. Your totalBill is 1200Rs<br>"
                typing.style.display = 'none'},4000)
            setTimeout(function(){
                list.innerHTML +="<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>: Thank you for ordering from us! Have a great day! <br>"
                typing.style.display = 'none'},4000)
            }
        
        
        else if(elem.value=="b" || elem.value=="B"){
            setTimeout(function(){
                list.innerHTML +="<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>: We have the following flavors available: Margherita,Fajita,Cheese Exterem, Afgani Tikka, Supreme <br>"
                typing.style.display = 'none'},2000)
            }
     else if(elem.value=="c" || elem.value=="C"){
        setTimeout(function(){
            list.innerHTML +="<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>: Our most popular flavors are Margherita and Supreme.<br>"
            typing.style.display = 'none'},2000)
    }
   else if(elem.value=="d" || elem.value=="D"){
        setTimeout(function(){
            list.innerHTML +="<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>: Yes, we have a special offer of 20% off on all orders above 1000Rs.<br>"
            typing.style.display = 'none'},2000)
        }
   else if(elem.value=="e" || elem.value=="E"){
        setTimeout(function(){
            list.innerHTML +="<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>: Thank you for chatting with us! Have a great day! <br>"
            typing.style.display = 'none'},2000)
        }
       else {
            setTimeout(function () {

                list.innerHTML += "<br> <img src='bot.jpg' width='30' height='30' Style= border-radius:20px;>: I'm sorry, I didn't understand that. Can you please rephrase?<br>"
                typing.style.display = 'none'
            }, 2000)
        }
        elem.value = ""
  
 }}

      