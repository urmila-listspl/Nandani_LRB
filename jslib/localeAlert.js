function doOnLoad()
{
	window.status = "start localeAlert";
	var localeAlertObj = window.dialogArguments;
	if(localeAlertObj == null)
	{
		window.close();
	}
	else
	{
		var but=localeAlertObj.alertButton;
		var msgText=localeAlertObj.alertText;
		var okStr=localeAlertObj.ok;
		var okcancelStr=localeAlertObj.okcancel;
		document.getElementById('alertText').innerHTML=msgText;
		document.getElementById('ok').value=okStr;
		document.getElementById('okcancel').value=okcancelStr;
		if(but==1)
		{
			document.getElementById('okcancel').style.display='none';
		}
	}
}

function alertOk()
{
	
	var retobj = new Object();
	retobj.retstr = true;
	window.returnValue = retobj;
	window.close();
}

function alertOkCancel()
{

	var retobj = new Object();
	retobj.retstr = false;
	window.returnValue = retobj;
	window.close();
}


function keyListener(key)
{
	if(key == "ESC")
	{
		alertCancle();
	}
	if(key == "ENTER")
	{
		alertOk();
	}
}
