var mygrid=null;
var data="";
var rows =0;
var col =0;
var sel_id=0;
var baseurl=document.URL;
var retstr = null;
var fileurl = "";

function doonloadfun()
{
	var lov = window.dialogArguments;
	if(lov == null)
	{
		window.close();
	}
	else
	{
		fileurl = lov.ValueStr;
	}	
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
	var to_link = document.getElementById('crtlink').value;
	to_links = new String(to_link);
	var to_linkpath = document.getElementById('browse').value;
	
	if(to_link == "")
	{
		alert("Document Name(In Short) Must Be Entered");
		document.getElementById('crtlink').focus();
	}	
	else
	{
		if(to_linkpath == "")
		{
			alert("Document Path Must Be Entered");
//			document.getElementById('browse').focus();
		}	
		else
		{
			if(to_linkpath.indexOf("ERP")==-1)
				alert("Invalid Path");
			else
			{
				if(to_linkpath.indexOf("ERP\\Documents")==-1)
					alert("Invalid Path");
				else
				{
					var initpath = to_linkpath.substring(to_linkpath.indexOf("Documents"),to_linkpath.length);
					initpath = fileurl + "" + initpath;
					while(initpath.indexOf("\\")!=-1)
					{
						initpath=initpath.replace("\\","//");
					}

//					document.location.href(to_linkpath);
					var valstr = to_link + "," + initpath;

					var retobj = new Object();
					retobj.retstr = valstr;
					window.returnValue = retobj;
					window.close();
					
				}
			}	
		}
	}	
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
