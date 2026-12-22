var fieldObj;
var projectIni = new Array();
var localeArray = new Array();

var modulecd="";
var bankname="";
var dbConn="";
var database="";
var retData =0;
var logflg = 0;
var userflg = 1;
var passflg = 1;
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
/*	
	var  qry = "select DBD_USER, DBD_DBLINK from DBDRIVERS where DBD_DRIVERID = (select QRYBDDEF_DBDRIVER from QURYBUILDDEFHDR where QRYBDDEF_TABLECODE = 'configurr')";
	newExecuteQuery('dummy','', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
	var data = getResultData.split("~");
	var usernm = '',dblink = '';
	
	if(!isBlank(data[0]))
	usernm = data[0] + ".";
	
	if(!isBlank(data[1]))
	dblink = "@" + data[1];
	
	
	qry = "select CFG_VARVALUE from #configurr# where CFG_VARNAME = 'BANK_NAME'";
	newExecuteQuery('dummy','', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
	*/
	//document.getElementById('bank_name').innerHTML = bankname;
	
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


function checkUser()
{
	//alert("In check user")
	var user = document.getElementById('usm_code').value;
	var dta = "";
	
	$.ajax({
		 url  : "../jsplib/checkUserAndPassword.jsp?val="+encodeURIComponent(user)+"&uspass_flag=1",
		 type : "POST",
		 dataType : "text",
		 async : false,
		 success : function(data)
		 {
			retData=data;
		 },
		 error : function(data)
		 {
			alert('Error Occured While Checking User'); 
			
		 }
			   
    });
}

function checkPassword()
{
	var pass = document.getElementById('usm_password').value;
	var user = document.getElementById('usm_code').value;
	var dta = "";
	
	
	if(!isBlank(user) && !isBlank(pass))
	{
		$.ajax({
			 url  : "../jsplib/checkUserAndPassword.jsp?val="+encodeURIComponent(pass)+"&uspass_flag=2&uscode="+encodeURIComponent(user),
			 type : "POST",
			 dataType : "text",
			 async : false,
			 success : function(data)
			 {
				 retData = data;
			 },
			 error : function(data)
			 {
				alert('Error Occured While Checking Password'); 
			 }
				   
		});
	}
	if(isBlank(user) && !isBlank(pass))
	{
		alert("Enter User");
		document.getElementById("usm_password").value = "";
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
		
		     checkUser();
			 userflg = 1;
			 var msg="";
 			 if(retData == 1)
			 {
				msg='This User Is Cancelled For This Module';
			 }
			 if(retData == 2)
			 {
				msg='This User Is Cancelled From CBS Module';
			 }
			 if(retData == 3)
			 {
				msg='This User Is Not Valid';
			 }
			 if(retData == 4)
			 {
				msg='User Data Not Found';
			 }
			 if(retData == 5)
			 {
				msg='Exception Occured'; 
			 }
			 if(retData == 0)
			 {
				 userflg = 0;
				//logflg = 0;	 
			 }
			 if(msg!="")
			 {
				 userflg = 1;//logflg = 1;
				flagAndFocusSet('master','usm_code',msg,'','',1);
				return false;
				//curObj.focus();
			 }
		//document.getElementById("dummy_password").value=decrypt(document.getElementById("dummy_password").value);
		
	}
	if(curObj.id == 'usm_password' && curObj.value!='')
	{
			checkPassword();
			passflg = 1;
			var msg = "";
			if(retData == 1)
			msg = "Password Is Incorrect";
			if(retData == 5)
			msg='Exception Occured'; 
			if(retData == 2)
			   	passflg = 0;//logflg = 0;
			if(msg!="")
			{
				passflg = 1;//logflg = 1;
				flagAndFocusSet('master','usm_password',msg,'','',1);
				return false;
			}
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
	//var bank_nm = document.getElementById('bank_name').innerHTML;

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
//alert("valueStr=="+valueStr);
		url=baseurl+"jsplib/connectionsession.jsp"+valueStr;
//alert("url=="+url);
	}
	else if(from == 'submit')
	{
		var usr = document.getElementById('usm_code').value;
		var initials=document.getElementById('usm_initials').value;
		document.getElementById('dt').disabled = false;
		var curdt = document.getElementById('dt').value;
		document.getElementById('dt').disabled = true;
		var curdt1 = document.getElementById('usm_date').value;
		var tmp =getResultData;
		var qry = "select sch_varvalue from configurations_prm_gen where sch_varcode = 'CURRENT_VERSION'";
	    newExecuteQuery('qry','qry', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
		var usm_vr = getResultData;	
		
		var patchdate = "select sch_varvalue from configurations_prm_gen where sch_varcode = 'PATCHDATE'";
	    newExecuteQuery('patchdate','patchdate', "jsplib/exeLoadData.jsp","n","MAN",'detail', patchdate);
		var patchdate_vr = getResultData;	

		getResultData=tmp;
		/*var school_namestr = " SELECT SIM_NAME FROM SCHOOL_HDR";	
	newExecuteQuery('school_hdr','school_name',"jsplib/exeLoadData.jsp","n",'GEN','master',school_namestr);*/
		//localeName = document.getElementById('localeNameStr').value;
		valueStr=baseurl+"jsplib/session.jsp?usm_code="+usr+"&dt="+curdt+"&usm_initials="+initials+"&p_locale="+localeName+"&usm_version="+usm_vr+"&usm_patchdate="+patchdate_vr;
		valueStr=valueStr+"&p_helpKeyOne="+helpKeyOne+"&p_helpKeyTwo="+helpKeyTwo+"&p_schoolName="+encodeURIComponent(getResultData);//+"&bk_name="+bank_nm;
		url=valueStr;
		//alert(url);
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
	//getBaseUrl('submit');
	//if(login_flag==1 && logflg == 0)
	//{
		/*var element = document.getElementById("removePwd");
		var child=document.getElementById("usm_password");
		element.removeChild(child);*/
	//	document.getElementById("login").submit();
	//}
	 if(userflg == 0  && passflg == 0) {
		    checkUser();
		    if(retData == 0) {
				checkPassword();
				if(retData == 2) {
					getBaseUrl('submit');
					if(login_flag == 1 )
					{
					   var element = document.getElementById("removePwd");
					   var child=document.getElementById("usm_password");
					   element.removeChild(child);
					   document.getElementById('user_trace_code').value = document.getElementById('usm_initials').value;
					   document.getElementById("login").submit();
					}
					else {
						alert('Exception Occured While Login');	
						document.getElementById('usm_code').value = "";
						document.getElementById('usm_password').value = "";
					}
				}
				else {
					alert('Invalid Credentials'); 
					document.getElementById('usm_code').value = "";
					document.getElementById('usm_password').value = "";
				}
			}
			else {
				alert('Invalid Credentials'); 
				document.getElementById('usm_code').value = "";
				document.getElementById('usm_password').value = "";
			}
       }
       else {
	    	alert('Invalid Credentials'); 
            document.getElementById('usm_code').value = "";
            document.getElementById('usm_password').value = "";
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