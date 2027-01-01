// _________________________Chapter 2
// Q#1: Declare a variable called username.
var username

// Q#2 Declare a variable called myName & assign to it a string that represent your full name.
var myName = "Qandeel"

// Q#3 Write script to
// a) Declare a js variable titled massage.
// b) Assign hello world to variable massage
// c) Display the massage in alert box.
var massage
massage = "Hello World"
// alert(massage)

// Q#4 Write a script to save  student bio data in js variable and show the data in alert boxes
var fname ="Qandeel"
// alert(fname)
var age = 15
// alert(age)
var certified ="Certified Mobile Application Development"
// alert(certified)


// Q#5 Write a script to display the following alert using one js variable
var food ="PIZZA \n PIZZ \n PIZ \n PI \n P"
// alert(food)


// Q#6 Declare a  variable called email and asign to it a string that represent your email address show the below mentioned in an alert box
var email =
email = "Example@gmail.com"
// alert("My email address is" +" " + email)

// Q#7 Declare a variable called book and give it the value Dispaly the following massage in an alert box.
var book
book ="the smart way to learn javascript"
/
// Q#8 write a script to display this in browser through js
document.write("Yah! I can write HTML content through javascript😎 <br>")

// Q#9 Store following stirng in a variable and show in alert and browser through js
var design ="▃ ▃ ▃ ▃ ▃ ▃ ▃ இଘ♨︎இଘ ▃ ▃ ▃ ▃ ▃ ▃ ▃"
// alert(design)

// ________________________________Chapter 2

document.write("CHAPTER 3 <br>")
// alert("Chapter 3")

// Q#1 Declare a variable called age and assign ti it your age show  your age in analert box

var age
age = 15
// alert(age)

// Q#2 Declare a initialize a variable to keep  track of how many times a visitor has visited a web page show her number of visit  on your web page eg you have visited this site N times

var visited
visited ="1"
// alert("You have visited this site" +" " + visited  +" " +"times")

// Q#3 Declare a variable called birthyear and assign to it your birth year show the following massage in your browser

var by
by ="MY birth year is 1990 <br>"
document.write(by)

// Q#4 A visitor visits an online clothing store www.xyzclothing.com write a script to store in variables the following information:
// a. visitor's name
// b.Product title 
// c.Quantity i.e how many products a visitor want to order
// Show the following massage in your browser ."John order 5T-shirt on XYZ Clothing store"

var Visitor_names="Aliza"
var product = "Shoes"
var quantity = 3
document.write(Visitor_names +" "  + product + " " + quantity )

// ________________________________Chapter4
//Q#1 Declare 3 variable in one statement 
var my_name1
var my_age
var my_class

//Q#2 Declare 5 legal and illegal variables name
// legal
var MyName
var My_age
var myClass
var $
var HELLO

// illagel
// var My-name
// var my^class
// var 1my-age
// var *my
// var @email

// Q#3
// a A heading stating Rules of naming js variable
document.write("<br> <h1>Rules of naming JS variables</h1><br>")
// // b variable only contain_______,_________,______________and_________.
document.write("<br><p>variable names can only contain number,$,_</p>")
document.write("<br><p>Variabkes name are case sensitive</p>")
document.write("<br><p>Variable names should not be JS keyword")
// $,_,hello$,HY,

// _____________________________chapter-5
// // write a program that take two numbers and them in a new variable show the result in our browser
document.write("<h2>Chapter 5</h2>")
let add = 5
let add1 = 6
let sum = add + add1
document.write("<p>Sum of" + "  " + add  + " " + "and" + " " + add1 +"is" + " " + sum)

let num = 6
let num2 = 4
let multiple = num * num2
document.write( "<br><h3> Multiplication</h3>" + multiple)

let division = num / num2
document.write("<br><h3> Division</h3>" + division)

let sub = num - num2
document.write("<br><h3> Subtraction</h3>" + sub)

let modulus = num % num2
document.write ("<br><h3> Modulus</h3>" + modulus)

// Q#3
let NUM
document.write("<br> b) Variable is" + " " + NUM)
NUM = 50
document.write("<br> d) Now variable is initialize it value is" + " " + NUM)
++NUM
document.write("<br> f) Now I use increment so,  after increament  it value is" +" "  + NUM)
NUM += 7
document.write("<br> h) Using additional assigment operator in variable it value is" + " " + NUM)
NUM--
document.write("<br>J) Now I use increment  so, after increament  it value is" +" "  + NUM)
NUM *= 3
document.write("<br> The remaider is" +" " + NUM)
 


// Q#4
let one_ticket_cost = 600
let buying = 5
let total_cost = one_ticket_cost * buying
document.write("<br> Total cost of buy" + buying +" " + " tickets to a movies is" +" "+ total_cost + "PKR")

// Q#5
document.write("<br><h3>TABLE OF 5</h3>")
let table = 5

document.write(table +" "+ "x 1" +" " + " ="+" " + table*1)
document.write("<br>" + table +" " + "x 2" +" " +" =" + table*2)
document.write("<br>" + table +" " + "x 2" +" " +" =" + table*3)
document.write("<br>" + table +" " + "x 2" +" " +" =" + table*4)
document.write("<br>" + table +" " + "x 2" +" " +" =" + table*5)
document.write("<br>" + table +" " + "x 2" +" " +" =" + table*6)
document.write("<br>" + table +" " + "x 2" +" " +" =" + table*7)
document.write("<br>" + table +" " + "x 2" +" " +" =" + table*8)
document.write("<br>" + table +" " + "x 2" +" " +" =" + table*9)
document.write("<br>" + table +" " + "x 2" +" " +" =" + table*10)

// Q#6
let Celsium_temp = 25
let Convert_C = (Celsium_temp*9/5) + 32   // it is formula
document.write("<br>Convert celsius into Fahrenheit it Ans is" + " " +Convert_C )

let  Farhen_temp = 210
let Convert_F = ( Farhen_temp-32)*5/9
document.write("<br> Convert fahrenheit into celsius so it ans is"+Convert_F)



// Q#7
document.write("<h2>Shopping Cart</h2>")
let item1_price = 3000
document.write(" Your item 1 price is " + " " + item1_price)
let item2 = 6000
document.write("<br>Your item 2 price is"+" " + item2)
let order_quantity = 2
document.write("<br>Your order quantity is" + " " +order_quantity)
let order2_quantity = 1
document.write("<br> Your second order quantity is" + " " + order2_quantity)
let shipping = 200 
document.write("<br> Shipping on order is " + " " +shipping)

var item1_total = item1_price*2
let total = item1_total + item2 + shipping
document.write("<br> your total amount is "+ total )


















