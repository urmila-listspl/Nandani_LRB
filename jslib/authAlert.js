var retobj = new Object();
retobj.insQry = "X";
retobj.updQry = "X";
retobj.status = "P";
var authStatus="PAR";
function doOnLoad()
{
	var paraStr;
	paraStr= location.search.substring(1);
	paraStr=decodeURIComponent(paraStr);
	if(paraStr!="")
	{
		var paraList=paraStr.split("&");
		for(var pcnt=0;pcnt<paraList.length;pcnt++)
		{
			var queryStr=paraList[pcnt].split("=");
			var itemName=queryStr[0];
			var itemValue=queryStr[1];
			document.getElementById(itemName).value=itemValue;
		}
	}
}

function doOnFieldBlur(currentObject)
{
	var authStr=document.getElementById("ADMUVStr").value;
	var valueStr=currentObject.value;
	if(authStr.indexOf("D")==-1 && valueStr=="R")
	{
		alert("Rejection Not Allowed");
		document.getElementById("aus_status").focus();
	}
}
function buttonClick()
{
	var valueStr=document.getElementById("aus_status").value;
	//alert(authStatus+"==="+valueStr);
	if(authStatus.indexOf(valueStr)!=-1)
	{
		var authStr=document.getElementById("ADMUVStr").value;
		if(authStr.indexOf("D")==-1 && document.getElementById("aus_status").value=="R")
		{
			alert("Rejection Not Allowed");
			document.getElemetnById("aus_status").focus();
			return false;
		}
		if(document.getElementById("aus_status").value=="P")
		{
			document.getElementById("aus_authby").value="";
			document.getElementById("aus_authdt").value="";
		}
		else
		{
			document.getElementById("aus_authby").value=document.getElementById("aus_entby").value;
			document.getElementById("aus_authdt").value=document.getElementById("aus_entdt").value;
		}
		retobj.insQry="X";
		retobj.delQry="X";
		var updateQuery="update authstack set aus_status='"+document.getElementById("aus_status").value+"'";
		updateQuery=updateQuery+" ,aus_authby='"+document.getElementById("aus_authby").value+"'";
		updateQuery=updateQuery+" ,aus_authdt=to_date('"+document.getElementById("aus_authdt").value+"','dd/mm/yyyy')";
		updateQuery=updateQuery+" where aus_progcode='"+document.getElementById("aus_progcode").value+"'";
		updateQuery=updateQuery+" and nvl(aus_pkval1,'X') =nvl('"+document.getElementById("aus_pkval1").value+"','X')";
		updateQuery=updateQuery+" and nvl(aus_pkval2,'X') =nvl('"+document.getElementById("aus_pkval2").value+"','X')";
		updateQuery=updateQuery+" and nvl(aus_pkval3,'X') =nvl('"+document.getElementById("aus_pkval3").value+"','X')";
		updateQuery=updateQuery+" and nvl(aus_pkval4,'X') =nvl('"+document.getElementById("aus_pkval4").value+"','X')";
		updateQuery=updateQuery+" and nvl(aus_pkval5,'X') =nvl('"+document.getElementById("aus_pkval5").value+"','X')";
		retobj.updQry = updateQuery;

		var insertQuery="insert into authstack (aus_progcode,aus_trandate,aus_pkval1,";
		insertQuery=insertQuery+"aus_pkval2,aus_pkval3,aus_pkval4,aus_pkval5,";
		insertQuery=insertQuery+"aus_entby,aus_entdt,aus_authby,aus_authdt,aus_status)";
		insertQuery=insertQuery+" values(";
		var columnNameStr="aus_progcode,aus_entdt,aus_pkval1,aus_pkval2,aus_pkval3,aus_pkval4,aus_pkval5,aus_entby,aus_entdt,aus_authby,aus_authdt,aus_status";
		columnNameStr=columnNameStr.split(",");
		for(var colCnt=0;colCnt<columnNameStr.length;colCnt++)
		{
			var valueStr="'"+document.getElementById(columnNameStr[colCnt]).value+"'";
			if(columnNameStr[colCnt]=='aus_trandate' || columnNameStr[colCnt]=='aus_entdt' || columnNameStr[colCnt]=='aus_authdt')
			{
				valueStr="to_date("+valueStr+",'dd/mm/yyyy')";
			}
			if(colCnt==0)
			{
				insertQuery=insertQuery+valueStr;
			}
			else
			{
				insertQuery=insertQuery+","+valueStr;
			}
		}
		retobj.insQry = insertQuery+")";
		retobj.status = document.getElementById("aus_status").value;
		window.returnValue = retobj;
		window.close();
	}
}

function keyListener(key)
{
	if(key == "ESC")
	{
		window.returnValue = retobj;
		window.close();
	}
}
