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



// ____________________________Q#7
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
// ______________________Q#8
let total_marks = 500
document.write("<br><br> Total marks is"+" " + total_marks)
let obt = 444
document.write("<br>Obtained marks is"+" " + obt)
let perc = obt / total_marks*100
document.write("<br> Your percentage is"+" " + perc) 
// ____________________________Q#9
let $ = 16
let saudi = 20
let exchange = ($ * 104.80) + (saudi *28)
let currency_total = exchange
document.write("<br><br> Total Currency is PKR:" + currency_total )

// ______________Q#10
var Num = 50
var calculation = Num + 5 *10 /2
document.write("<br>"+calculation)

// Q#11
let current_year = 2026
document.write("<br>"+current_year)
let birth_year = 2011
document.write("<br>"+birth_year)
let age = current_year - birth_year
document.write("<br> Your age is" +" " + age)

// Q#12

let radius = 20
let circumference = 2*3.142*radius
document.write("<br> Circumference of the circle is " + circumference)
let area = 3.142*radius*radius
document.write("<br>Area of the circle is"+area)
// Q#13
let snack = "lays."
let current_age = 15
let maximumage = 30
let estimated_amount = 2
let years_remaining = maximumage - current_age
let totalsnack = years_remaining *365 *estimated_amount
document.write("<br> You  will need" + " "+ totalsnack +" " + snack +" "+" to last you until the age of "+ maximumage)






