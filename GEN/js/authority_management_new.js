var flag=0;
function extraOnProgramLoad()
{
	document.getElementById("auth_usrgrpcode").focus();
}

function extraOnFieldFocus(curObj)
{
}

function extraOnFieldBlur(curObj)
{  
	if(curObj.id=="auth_prgrptqry" && curObj.value!="" && flag==0)
	{
		flag=1;
		var userCode=document.getElementById("auth_usrgrpcode").value;
		var moduleCode=document.getElementById("auth_modulecode").value;
		var type=document.getElementById("auth_prgrptqry").value;
		var entryNo=document.getElementById("auth_entryno").value;
		var selQuery=" SELECT "+entryNo+" autt_entryno,prgh_code ";
		selQuery=selQuery+" autt_authcode,prgh_title,";
		selQuery=selQuery+" DECODE(INSTR(nvl(autt_authstr,'X'),'AMDUV'),0,'0','1') ";
		selQuery=selQuery+" autt_add,DECODE(INSTR(nvl(autt_authstr,'X'),'AMDUV'),0,'0','1') ";
		selQuery=selQuery+" autt_authstr FROM  authority_tlr_gen,program_mst_gen WHERE";
		selQuery=selQuery+" autt_authcode=prgh_code AND autt_entryno = (SELECT";
		selQuery=selQuery+" MAX(auth_entryno) FROM authority_hdr_gen WHERE";
		selQuery=selQuery+" auth_usrgrpcode = '"+userCode+"'  AND auth_modulecode =";
		selQuery=selQuery+"'"+moduleCode+"' AND auth_prgrptqry ='"+type+"' )";
		selQuery=selQuery+" UNION SELECT  "+entryNo+" autt_entryno,prgh_code "; 
		selQuery=selQuery+" autt_authcode,prgh_title,'0'  autt_add,null autt_authstr FROM";
		selQuery=selQuery+" program_mst_gen WHERE prgh_module ='"+ moduleCode +"' AND ";
		selQuery=selQuery+" prgh_type ='"+ type +"' AND prgh_code";
		selQuery=selQuery+" NOT IN (SELECT autt_authcode FROM  authority_tlr_gen WHERE";
		selQuery=selQuery+" autt_entryno = (SELECT MAX(auth_entryno) ";
		selQuery=selQuery+" FROM authority_hdr_gen WHERE auth_usrgrpcode='"+userCode+"'";
		selQuery=selQuery+" AND auth_modulecode='"+ moduleCode+"'";
		selQuery=selQuery+" AND auth_prgrptqry='"+type+"')) ";
		newExecuteQuery('authority_tlr_gen','nill',"jsplib/exeLoadData.jsp","n",moduleName,'detail',selQuery);
		exeQryFlag=0;
	}
}
function extraDoOnCheck(rowId, cellInd, state)
{
	var gridObject=getGridObject('authority_tlr_gen');
	var auth_string=gridObject.cells(rowId,getColumnNo(gridObject,'autt_authstr')).getValue();
	if(getColumnNo(gridObject,"autt_add")==cellInd)
	{
		if(state)
		{
			if(auth_string.indexOf('AMDUV')==-1)
			{
				auth_string=auth_string+"AMDUV";
				gridObject.cells(rowId,getColumnNo(gridObject,'autt_authstr')).setValue(auth_string)
				
			}
		}
		else
		{
			if(auth_string.indexOf('AMDUV')!=-1)
			{
				auth_string=auth_string.replace("AMDUV","");
				gridObject.cells(rowId,getColumnNo(gridObject,'autt_authstr')).setValue(auth_string);
		
			}
		}
	}
}
function preValidation(gridobj,rowno,colno,colnm,colval)
{
// cursor on first editable column of last row at that time if validation not required of that column 
// then this last row delete using this doOnPreValidation function can do

  var status=doOnPreValidation(gridobj,rowno,colno,colnm,colval); 
  return status;
}

function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
{
// after validation of last editable column add blank row
//alert(gridobj+"   "+rowno+",   "+colno+",    "+colnm+",     "+colval);
	var status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval);
    return status;
}

function doOnRowSelected(id)
{
  	doOnRowSelected_V1(this);
 	document.getElementById("Delete_Row").style.display='none';
}
function myKeyListener(ev,key)
{
  return ;
}
function save_fun()
{
	document.getElementById("auth_entrystatus").value='P';
	document.getElementById("auth_userorgroup").value='U';
	doOnSave();  
	var baseurl=document.URL;
	var projectName=baseurl.split("/");
	projectName=projectName[3];
	var projectNameLength=projectName.length;
	var path=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"/";
	formurl=path+"jsplib/login.jsp";
	location.replace(formurl);
}

function afterExecuteQuery(tableName)
{
	if(tableName=='authority_tlr_gen')
	{
		setZeroValueFlag = "y";
	 	//setZeroValue('authority_tlr_gen');
	}
}
function doOnAfterSave()
{
	var entryNo=document.getElementById("auth_entryno").value;
	//var updtQuery="update authority_hdr_gen set auth_entrystatus='A' where  auth_entryno="+entryNo+"";
	//document.getElementById("hid_all_str").value=document.getElementById("hid_all_str").value+updtQuery+"###";
	//newExecuteQuery('','',"jsplib/exeLoadData.jsp","n",moduleName,'master',updtQuery);
}
function sel_all()
{
	
	var chk=document.getElementById('all_select').checked; 
	var gridobj=getGridObject("authority_tlr_gen");
	var norows=gridobj.getRowsNum();
	if(chk)
	{
		for(var no=0;no<norows;no++)
		{
		  gridobj.selectRow(no,true);
		  setValueToField("authority_tlr_gen","autt_add",chk);
		  setValueToField("authority_tlr_gen","autt_authstr",'AMDUV');
		}
	}
	else
	{
		
		for(var no=0;no<norows;no++)
		{
		  gridobj.selectRow(no,true);
		  setValueToField("authority_tlr_gen","autt_add",chk);
		  setValueToField("authority_tlr_gen","autt_authstr",'');
		}
		
	}
}
