var baseurl=document.URL;
var retstr = null;
var colStr="";
var noOfColumns="";
var noOfRows="";
var selectedItem="";
var curRow="";
var lov;
var concatStr="&para";

function doOnLoad()
{
	window.status = "start helpListRecord";
}

function pgcancel()
{
	var retobj = new Object();
	retobj.retstr = null;
	window.returnValue = retobj;
	window.close();
}

function cclose()
{

	var valstr='null';
	try
	{
		valstr=document.getElementById('colValue').value;
		valstr = valstr.substring(0,valstr.length-1);
	}catch(e)
	{
	valstr='null';
		
	}
	
	var retobj = new Object();
	retobj.retstr = valstr;
	window.returnValue = retobj;
	window.close();
}


function keyListener(key)
{
	if(key == "ESC")
	{
		var retobj = new Object();
		retobj.retstr = null;
		window.returnValue = retobj;
		window.close();
	}
	
	if(key == "ENTER")
	{
		cclose();
	}
}
