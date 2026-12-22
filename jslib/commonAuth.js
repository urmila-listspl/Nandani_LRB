//var calendarControl = new CalendarControl();

var updateAuthStr=""; // update statement for authorization
function dayBeginReqd()
{
	var formId=document.forms[0].id;
	var selectQry="select nvl(prgh_daybgnreqd,'N') prgh_daybgnreqd from program_mst_gen where prgh_progfilename='"+formId+".jsp'";
	newExecuteQuery('program_mst_gen','prgh_daybgnreqd',"jsplib/exeLoadData.jsp","n",moduleName,'master',selectQry);
	if(getResultData=="Y")
	{
		selectQry="select to_char(nvl(max(clh_date),trunc(sysdate)),'dd/mm/yyyy') clh_date from calender_hdr_gen ";
		selectQry=selectQry+" where nvl(clh_daybgnsts,'N')='Y' and nvl(clh_dayendsts,'N')='N'";
		newExecuteQuery('program_mst_gen','prgh_daybgnreqd',"jsplib/exeLoadData.jsp","n",moduleName,'master',selectQry);
		if(isBlank(getResultData))
		{
			showAlert("Please Run Day Begin Program,Day Begin Is Required For This Program","","",1);
			var baseurl=document.URL;
			var new_url = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
			var moduleUrl = document.URL;
			try
			{
				   moduleName=document.getElementById("module_name").value;
			}catch(e){}
			new_url = new_url+"/menu/"+moduleName.toLowerCase()+"_menu.jsp";
			location.replace(new_url);
		}
	}
	return true;
}

function authReqd()
{
	var formId=document.forms[0].id;
	var ADMUVStr=getAuthStr().toUpperCase();
	//alert('*** ADMUVStr:'+ADMUVStr);
	if(ADMUVStr.indexOf("U")!=-1)
	{
		var codeTitleAuthreqd=document.getElementById("authstr").value
		var codeTitleAuthreqd=codeTitleAuthreqd.split("~");
		var prgh_code=codeTitleAuthreqd[4];
		var prgh_title=codeTitleAuthreqd[1];
		var prgh_authreqd=codeTitleAuthreqd[3].toUpperCase();
		//alert('*** prgh_authreqd:'+prgh_authreqd);
		if(prgh_authreqd=="Y")
		{
			var url = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
			url = url+"/jsplib/authAlert.jsp";
			url=url+"?aus_progcode="+prgh_code+"&aus_progname="+prgh_title;
			selectQry="select to_char(nvl(max(clh_date),trunc(sysdate)),'dd/mm/yyyy') clh_date from calender_hdr_gen ";
			selectQry=selectQry+" where nvl(clh_daybgnsts,'N')='Y' and nvl(clh_dayendsts,'N')='N'";
			setWait();
			setWait();
			newExecuteQuery('program_mst_gen','prgh_daybgnreqd',"jsplib/exeLoadData.jsp","n",moduleName,'master',selectQry);
			var trandate=getResultData;
			url=url+"&aus_trandate="+trandate;
//			alert(" bean[0] : "+bean[0]);
			var pkFieldStr=getPropertyValue(bean[0],"","primary_key_fields");
			pkFieldStr=pkFieldStr.split(",");
//			alert(" pkFieldStr : "+pkFieldStr);
			var pkFieldCnt=0;
			for(pkFieldCnt=0;pkFieldCnt<pkFieldStr.length;pkFieldCnt++)
			{
				var colCnt=pkFieldCnt+1;
				var colName=trim(pkFieldStr[pkFieldCnt]);
				var valueStr=document.getElementById(colName).value;
				url=url+"&aus_pkval"+colCnt+"="+valueStr;
			}
			url=url+"&aus_entby="+document.getElementById('entryby').value;
			url=url+"&aus_entdt="+document.getElementById('entrydate').value;
			url=url+"&ADMUVStr="+ADMUVStr;
			//alert(" url : "+url);
			var returnStr=window.showModalDialog(url,"","dialogHeight:400px; dialogWidth:500px; dialogTop:100; dialogLeft:350; edge:Sunken; center:yes; resizable:no; dialogStatus:no; scroll:no;");
			if(returnStr!=null)
			{
				var updateQuery=returnStr.updQry;
				var updCnt=exeQryFlag;
				if(updCnt!=0)
				{
					if(updateQuery!="X")
					{
						document.getElementById("hid_all_str").value=document.getElementById("hid_all_str").value+updateQuery+"###";
//						newExecuteQuery("test","test","jsplib/exeLoadData.jsp","n",moduleName,'master',updateQuery);
					}
//					updCnt=getResultData;
				}
				if(updCnt==0)
				{
					var insertQuery=returnStr.insQry;
//					alert("insertQuery :"+insertQuery);
					if(insertQuery!="X")
					{
						document.getElementById("hid_all_str").value=document.getElementById("hid_all_str").value+insertQuery+"###";
//						newExecuteQuery("test","test","jsplib/exeLoadData.jsp","n",moduleName,'master',insertQuery);
//						alert(" insertQuery Result :"+getResultData);
					}
				}
				var authStatus=returnStr.status;
//				alert(" authStatus :"+authStatus+"updateAuthStr :"+updateAuthStr);
				updateAuthStr=updateAuthStr.replace("'P'","'"+authStatus+"'");
//				alert(" updateAuthStr : "+updateAuthStr);
				document.getElementById("hid_all_str").value=document.getElementById("hid_all_str").value+updateAuthStr+"###";
//				newExecuteQuery("test","test","jsplib/exeLoadData.jsp","n",moduleName,'master',updateAuthStr);
//				alert(" updateAuthStr Result : "+getResultData);
			}
		}
	}
}

function onClickAuthStack()
{
	var aus_progcode=gridObject.cells(gridObject.getSelectedId(),getColumnNo(gridObject,"aus_progcode")).getValue();
	var selectQry="select prgh_progfilename,prgh_module from program_mst_gen where prgh_code='"+aus_progcode+"'";
	newExecuteQuery('program_mst_gen','prgh_authreqd',"jsplib/exeLoadData.jsp","n",moduleName,'master',selectQry);
	var path=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"/";
	var prgh_progfilename=getResultData.split("~");
	prgh_progfilename=prgh_progfilename[0];
	moduleName=prgh_progfilename[1];
	var url=path+"/"+moduleName+"/"+prgh_progfilename;
	url=url+"?callfrom=authority_stack.jsp";
	var pkFieldStr="aus_pkval1,aus_pkval2,aus_pkval3,aus_pkval4,aus_pkval5";
	pkFieldStr=pkFieldStr.split(",");
	var pkFieldCnt=0;
	for(pkFieldCnt=0;pkFieldCnt<pkFieldStr.length;pkFieldCnt++)
	{
		var colName=trim(pkFieldStr[pkFieldCnt]);
		valueStr=gridObject.cells(gridObject.getSelectedId(),getColumnNo(gridObject,colName)).getValue();
		url=url+"&"+colName+"="+valueStr;
	}
	var returnStr=window.showModalDialog(url,"","dialogHeight:400px; dialogWidth:500px; dialogTop:100; dialogLeft:350; edge:Sunken; center:yes; resizable:no; dialogStatus:no; scroll:no;");
}

function loadFromAuthStack()
{
//	authority_stack.jsp
	var paraStr;
	paraStr= location.search.substring(1);
	if(paraStr!="")
	{
		var paraList=paraStr.split("&");
		var pkFieldStr=getPropertyValue(bean[0],"","primary_key_fields");
		pkFieldStr=pkFieldStr.split(",");
		for(var pcnt=0;pcnt<pkFieldStr.length;pcnt++)
		{
			
			var queryStr=paraList[pcnt].split("=");
			var itemName=pkFieldStr[pcnt];
			var itemValue=queryStr[1];
			if(itemName=="callfrom")
			{
				callfrom=itemValue;
			}
			else
			{
				document.getElementById(itemName).value=itemValue;
				document.getElementById(itemName).focus();
			}
		}
	}
	
}

// Check Your Entry Of Propgram in PROGRAM_MST_GEN,AUTHORITY_HDR_GEN,AUTHORITY_TLR_GEN.
// Check Value Of Column AUTT_AUTHSTR In The Table AUTHORITY_TLR_GEN  
// 'A' - Addition , 'M' -> Special , 'D' -> Deletion , 'V' -> View ,'U' -> Authorization
// frm -> L for Form Load , N for Add New Record , O for Old Record
// L - Load Form 
// N - New Entry 
// O - Old Entry 
// S(Special Authority)  - If you want to change in entry after authorization then call authChecking('S').
//  document.getElementById("authstr").value -> 
//  sequence Of values prgh_progfilename||'~'||initcap(prgh_title)||'~'||prgh_type||'~'||nvl(prgh_authreqd,'N')||'~'||prgh_code||~||autt_authstr
function authChecking(frm)
{ 

	if(isBlank(moduleName)||moduleName=='menu')
	 {  
		 return true;
	 }
	try
	{
		var codeTitleAuthreqd=document.getElementById("authstr").value;
		var codeTitleAuthreqd=codeTitleAuthreqd.split("~");
		var prgh_type=codeTitleAuthreqd[2].toUpperCase();
		var prgh_authreqd=codeTitleAuthreqd[3].toUpperCase();
		var ADMUVStr=codeTitleAuthreqd[5].toUpperCase();
		//alert(" in function authChecking  frm : "+frm+" ADMUVStr : "+ADMUVStr);
		if(frm=='L')
		{
			if(isBlank(ADMUVStr))
			 {
				 // You Do Not Have Authority Of This Program.
				validFieldFlag=1;
				validFlag=1;
				showAlert("10030^","","",1);
				return false;
			 }
			if (ADMUVStr.indexOf('A')!=-1)
			{
				document.getElementById("Save").disabled = false;
			}
			else if (ADMUVStr.indexOf('A')==-1)
			{
				document.getElementById("Save").disabled = true;
			}
			if(prgh_type=='Q' || prgh_type=='R')
			{
				document.getElementById("Save").style.display="none";
				document.getElementById("SaveResume").style.display="none";
			}
			else
			{
				ADMUVStr=ADMUVStr.replace(/N/g,"");
				if (ADMUVStr.indexOf('V')==0)
				{
					document.getElementById("Save").style.display="none";
					document.getElementById("SaveResume").style.display="none";
				}
			}

		}
		else if(frm=='N')
		{
			if (ADMUVStr.indexOf('A')==-1)
			{
				validFieldFlag=1;
				validFlag=1;
				showAlert("10035^"," Addtion.","",1);
				return false;
			}
		}
		else if(frm=='O')
		{
			if (ADMUVStr.indexOf('V')==-1)
			{
				validFieldFlag=1;
				validFlag=1;
				showAlert("10035^"," View","",1);
				return false;
			}
		}
		else if(frm=='S')
		{
			if(prgh_type=="P")
			{
				if(prgh_authreqd=="Y")
				{
					if(ADMUVStr.indexOf('M')!=-1)
					{
						document.getElementById("Save").disabled=false;
					}
					else if(ADMUVStr.indexOf('M')==-1)
					{
						document.getElementById("Save").disabled=true;
					}
				}
			}
		}
		return true;
	}catch(e)
	{
	/*	validFieldFlag=1;
		validFlag=1;
		 
	    showAlert("10030^","","",1);*/
		return true;
	}
//	return true;
}
// get authority string of program
function getAuthStr()
{
	var ADMUVStr="";
	 
	 if(isBlank(moduleName)||moduleName=='menu')
	 {  
		 return "AMDUV";
	 }
	try
	{  
		var progNmAuthStr = document.getElementById("authstr").value;
		
		progNmAuthStr=progNmAuthStr.split("~");
		if(!isBlank(progNmAuthStr[5]))
		{
			ADMUVStr=progNmAuthStr[5];
		}
		 
	}catch(e)
	{ 
	 
	return "AMDUV";
	}
	 
	return ADMUVStr;
}

