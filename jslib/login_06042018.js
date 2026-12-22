var fieldObj;
var projectIni = new Array();
var localeArray = new Array();
var modulecd="";
var bankname="";
var dbConn="";
var database="";
var isOnUserFocus=true;

function extraOnProgramLoad()
{
	projectIni=setIniIdValue();
	localeName=getIniIdValue('locale');
	database=getIniIdValue('database');
	modulecd=getIniIdValue('modulecd');
	bankname=getIniIdValue('bankname');
	dbConn=getIniIdValue('conn_String');
  	helpKeyOne=getIniIdValue('helpKeyOne');
	helpKeyTwo=getIniIdValue('helpKeyTwo');
	path=getIniIdValue('path');
	imagePath=getIniIdValue('imagePath');
	//alert(imagePath);
	getBaseUrl('onload');
	//document.getElementById("usm_code").focus();
}

function extraOnFieldFocus(curObj)
{
	if(curObj.id == 'usm_code')
	{
		if(isOnUserFocus)
		{
			isOnUserFocus=false;
			getBaseUrl('onfocus');
		}
	}
	
}

function extraOnFieldBlur(curObj)
{
	/*if(curObj.id == 'localeNameStr' && curObj.value!='')
	{
         getBaseUrl('onload');
  	}*/
	if(curObj.id == 'usm_code' && curObj.value!='')
	{
		document.getElementById("dummy_password").value=decrypt(document.getElementById("dummy_password").value);
	}
	/*if(curObj.id == 'localeNameStr')
	{
	    if(document.getElementById("localeNameStr").value=="")
	    {
			validFlag = 1;
			validFieldFlag=1;
			document.getElementById("localeNameStr").focus();
			return;
  	     }
  	     else if(document.getElementById("localeNameStr").value!="")
  	     {
  	        localeName=document.getElementById("localeNameStr").value;
  	         if (localeName!="english")
	         {
	               localeArray=setLocaleValues();
	       	       dbUserName=getLocaleValues(localeName,'username');
	       	       dbPassword=getLocaleValues(localeName,'password');
	       	       dbConn=getLocaleValues(localeName,'conn_String');
	         }
  	         getBaseUrl('onload');
		//	 init();
  	     }
  	}*/

}


/*

	FUNCTION getBaseUrl() FOR PASSING THE BASE URL TO SESSION.JSP FILE
	AND PASS THE BASE URL TO THIS FILE AS PARAMETER
*/
function getBaseUrl(from)
{
	document.getElementById('dt').value = isodatetime('INITIAL');
    var baseurl=document.URL;
	var projectName=baseurl.split("/");
	projectName=projectName[3];
	var projectNameLength=projectName.length;
    baseurl=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";	
	var url="";
	if(from == 'onload')
	{
		url="closeconnection.jsp";
	}
	else if(from == 'onfocus')
	{
		var valueStr="?p_path="+path+"&p_database="+database;
		valueStr=valueStr+"&modulecd="+modulecd;
		valueStr=valueStr+"&p_connstr="+dbConn+"&p_locale="+localeName;
		url=baseurl+"jsplib/connectionsession.jsp"+valueStr;
	}
	else if(from == 'submit')
	{
		var usr = document.getElementById('usm_code').value;
		var initials=document.getElementById('usm_initials').value;
		document.getElementById('dt').disabled = false;
		var curdt = document.getElementById('dt').value;
		document.getElementById('dt').disabled = true;
		var curdt1 = document.getElementById('usm_date').value;
		/*var school_namestr = " SELECT SIM_NAME FROM SCHOOL_HDR";	
	newExecuteQuery('school_hdr','school_name',"jsplib/exeLoadData.jsp","n",'GEN','master',school_namestr);*/
		//localeName = document.getElementById('localeNameStr').value;
		valueStr=baseurl+"jsplib/session.jsp?usm_code="+usr+"&dt="+curdt+"&usm_initials="+initials+"&p_locale="+localeName;
		valueStr=valueStr+"&p_helpKeyOne="+helpKeyOne+"&p_helpKeyTwo="+helpKeyTwo+"&p_schoolName="+encodeURIComponent(getResultData);
		url=valueStr;
		
	}
	if (window.XMLHttpRequest)
	{
		reqst = new XMLHttpRequest();
		reqst.onreadystatechange = processReqChange_login;
		reqst.open("GET", url, false);
		reqst.send(null);
	}
	// branch for IE/Windows ActiveX version
	else 
	{
		reqst = new ActiveXObject("Microsoft.XMLHTTP");
		if (reqst)
		{
			Flag = 0;
			reqst.onreadystatechange = processReqChange_login;
			reqst.open("GET", url, false);
			reqst.send(null);
		}
	}  
	
};
/*
	CHECK THE STATUS OF REQUEST i.e. READY(req.readyState = 4) OR NOT AND ALSO CHECKS 
	THE STATUS(req.status = 200)
*/
function processReqChange_login()
{
	// only if req shows "complete"
	if (reqst.readyState == 4)
	{
		// only if "OK"
		if (reqst.status == 200)
		{
			var restq = reqst.responseText;
//			if (Flag == 1)
			{
				executesession(restq);
				if(validFlag != 0)
				{
					validFlag = 0;
					//document.getElementById('localeNameStr').focus();
				}
			}
		}
	}
}

function executesession(rest)
{
//alert(rest);
	if(rest == "nill")
		login_flag = 0;
	else
		login_flag = 1;
}

/*
	TO SUBMIT THE FORM USING THE TYPE BUTTON AND CHECK ALL THE FORM VALIDAION BEFORE 
	SUBMITTING THE FORM
*/
function callJsp()
{
//	var elementIDs = document.elements;
	var i = 0;
	var validformflag = 0;
	validFlag=0;
	if(document.getElementById('usm_code').value=="")
	{
		showAlert("2001^","","",1);
		return;
	}
	if(document.getElementById('usm_password').value=="")
	{
		showAlert("2000^","","",1);
		return;
	}
	
	/*var countdt="select count(datechk) dt from  trial_check";
		newExecuteQuery("","","jsplib//exeLoadData.jsp",'n','MAN',"master",countdt);
		//alert(getResultData);
		if(Number(getResultData)==0)
		{	
		var dummyinsert="insert into trial_check (datechk)values(sysdate +31)";
		newExecuteQuery("","","jsplib//exeLoadData.jsp",'n','MAN',"master",dummyinsert);		
		//alert("blanck");
		}
		else 
		{
			//alert("not blanck");
			var chk="select nvl(to_char(datechk,'dd/mm/yyyy'),sysdate) dt11  from  trial_check";
		newExecuteQuery("","","jsplib//exeLoadData.jsp",'n','MAN',"master",chk);
		var d=getResultData;
		//alert(d);
		
		var chk22="select to_char(sysdate,'dd/mm/yyyy') dt11  from  trial_check";
		newExecuteQuery("","","jsplib//exeLoadData.jsp",'n','MAN',"master",chk22);
		var sd=getResultData;
		//alert(sd);
			var cmpdt1=compareDate(d,sd);
			
			//alert(cmpdt1);
			if(Number(cmpdt1)==0 || Number(cmpdt1)==-1)
			{
				validFlag=1;
				validFieldFlag=1;
				alert("Your Trial Period is Expired");
				window.open('','_self','');
				window.close();
				//showAlert("10183^",prev_admdt,"10215^","1");
				//alert("cmpdt1");
				return false;				
			}
		

		}*/
//	elementIDs[i].focus();
//	document.getElementById('usm_code').focus();
//	alert(elementIDs[i]);
	//callValidate(document.getElementById('usm_code'));
	/*if(validFlag!=0)
	{
		document.getElementById('usm_code').focus();
		return;
	}*/
	//alert(document.getElementById("usm_defmodule").value);
	var dt=document.getElementById("dt").value;
	var usm_code=document.getElementById("usm_code").value;
/*
	setTimeout("getBaseUrl('submit'),5000");
*/
    //alert(document.getElementById('usm_initials').value);
	getBaseUrl('submit');
	if(login_flag==1)
	{
	     document.getElementById("login").submit();
	}
}

function isodatetime(from) 
{
	var time;
	var time2;
	var today = new Date();
	var year = today.getYear();
	if (year < 2000) // Y2K Fix, Isaac Powell
	year = year + 1900; // http://onyx.idbsu.edu/~ipowell
	var month = today.getMonth() + 1;
	var day = today.getDate();
	var hour = today.getHours();
	var hourUTC = today.getUTCHours();
	var diff = hour - hourUTC;
	var hourdifference = Math.abs(diff);
	var minute = today.getMinutes();
	var minuteUTC = today.getUTCMinutes();
	var minutedifference;
	var second = today.getSeconds();
	var timezone;
	if (minute != minuteUTC && minuteUTC < 30 && diff < 0) 
	{ 
		hourdifference--; 
	}
	if (minute != minuteUTC && minuteUTC > 30 && diff > 0) 
	{ 
		hourdifference--; 
	}
	if (minute != minuteUTC) 
	{
		minutedifference = ":30";
	}
	else 
	{
		minutedifference = ":00";
	}
	if (hourdifference < 10) 
	{ 
		timezone = "0" + hourdifference + minutedifference;
	}
	else 
	{
		timezone = "" + hourdifference + minutedifference;
	}
	if (diff < 0) 
	{
		timezone = "-" + timezone;
	}
	else 
	{
		timezone = "+" + timezone;
	}
	if (month <= 9) month = "0" + month;
	if (day <= 9) day = "0" + day;
	if (hour <= 9) hour = "0" + hour;
	if (minute <= 9) minute = "0" + minute;
	if (second <= 9) second = "0" + second;
	time = year + "-" + month + "-" + day + "T"	+ hour + ":" + minute + ":" + second + timezone;
	time2 = day + "/" + month + "/" + year ;
//alert('time '+time);
//alert('time2 '+time2);
	if(from == 'INITIAL')
		return time2;
	else
		return timezone;

}
function myKeyListener(e,key)
{
	return "";
}
function redirect()
{
    window.location='http://172.100.30.74:8086/MFNERP/jsplib/MFNlogin.html';
}