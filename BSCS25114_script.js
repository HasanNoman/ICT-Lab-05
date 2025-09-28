window.onload = function greet()
	{
		if(page=="Home")
		{
			alert("Welcome to The Green Sprout! Get Started");
		}
	}

function Availability1()
	{
		alert ("Gardening Trowels Are In Stock! Buy Now!");
	}

function Availability2()
	{
		alert ("Sorry! Watering Cans Are Out Of Stock");
	}

function Availability3()
	{
		alert ("Potting Soil Is In Stock! Buy Now!");
	}

function Availability4()
	{
		alert ("Flower Pots Are In Stock! Buy Now!");
	}

function Availability5()
	{
		alert ("Seed Packets Are In Stock! Buy Now!");
	}

function CheckValues()
	{
		let l = document.getElementById('entername').value.length;
		if (l == 0) alert("Name Cannot Be Empty!");

		let m = document.getElementById('enteremail').value.length;
              	if (m == 0) alert("Email Address Cannot Be Empty!");

		let n = document.getElementById('messagebox').value.length;
              	if (n == 0) alert("Message Box Cannot Be Empty!");

		let emailtext=document.getElementById('enteremail').value;
		let i = emailtext.indexOf('@');
		if (i == -1) alert("Invalid Email Address, Must Contain '@' ");
		let j = emailtext.indexOf('.');
		if (j == -1) alert("Invalid Email Address, Must Contain '.' ");
	}








