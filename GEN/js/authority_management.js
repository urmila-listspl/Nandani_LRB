var flag=0;
var authority_tll_genObj="";
function extraOnProgramLoad()
{
	document.getElementById("role").style.display='none';
	document.getElementById("auth_userorgroup").focus();
	authority_tll_genObj=getGridObject("authority_tll_gen");
	
}

function extraOnFieldFocus(curObj)
{

}

function extraOnFieldBlur(curObj)
{  
	if(curObj.id=="auth_userorgroup" && !isBlank(curObj.value))
	{
		if(curObj.value=="U")
		{
			setPropertyValue('authority_hdr_gen','auth_usrgrpcode','lovqry','usm_initial_name');
		}
		else if(curObj.value=="G")
		{
			setPropertyValue('authority_hdr_gen','auth_usrgrpcode','lovqry','role_code_name');
		}
	}
	if(curObj.id=="auth_prgrptqry" && !isBlank(curObj.value))
	{
		setColumnWidth('authority_tlr_gen','autt_add',100);
		setColumnWidth('authority_tlr_gen','autt_modify',100);
		setColumnWidth('authority_tlr_gen','autt_delete',100);
		setColumnWidth('authority_tlr_gen','autt_auth',100);
		if(curObj.value=="Q" || curObj.value=="R")
		{
			setColumnWidth('authority_tlr_gen','autt_add',0);
			setColumnWidth('authority_tlr_gen','autt_modify',0);
			setColumnWidth('authority_tlr_gen','autt_delete',0);
			setColumnWidth('authority_tlr_gen','autt_auth',0);
		}
		var auth_usrgrpcode=document.getElementById("auth_usrgrpcode").value;
		var auth_modulecode=document.getElementById("auth_modulecode").value;
		var auth_userorgroup=document.getElementById("auth_userorgroup").value;
		var auth_prgrptqry=curObj.value;
		var auth_entryno=document.getElementById("auth_entryno").value;
		curObj.disabled=true;
		if(auth_userorgroup=='G' && auth_prgrptqry=='G')
		{
			validFlag=1;
			validFieldFlag=1;
			showAlert("Allow Only Program,Report,Query,Special","","",1);
			return false;
		}
		if(flag==0)
		{
			flag=1;
			if(auth_prgrptqry!='G')
			{
				var selQuery=" SELECT "+auth_entryno+" autt_entryno,prgh_code ";
				selQuery=selQuery+" autt_authcode,prgh_title,";
				selQuery=selQuery+" DECODE(INSTR(nvl(autt_authstr,'X'),'A'),0,'0','1') ";
				selQuery=selQuery+" autt_add,DECODE(INSTR(nvl(autt_authstr,'X'),'M'),0,'0','1') ";
				selQuery=selQuery+" autt_modify,DECODE(INSTR(nvl(autt_authstr,'X'),'D'),0,'0','1')";
				selQuery=selQuery+" autt_delete,DECODE(INSTR(nvl(autt_authstr,'X'),'U'),0,'0','1')";
				selQuery=selQuery+" autt_auth,DECODE(INSTR(nvl(autt_authstr,'X'),'V'),0,'0','1')";
				selQuery=selQuery+" autt_view,autt_authstr FROM  authority_tlr_gen,program_mst_gen WHERE";
				selQuery=selQuery+" autt_authcode=prgh_code AND autt_entryno = (SELECT";
				selQuery=selQuery+" MAX(auth_entryno) FROM authority_hdr_gen WHERE";
				selQuery=selQuery+" auth_usrgrpcode = '"+auth_usrgrpcode+"'  AND auth_modulecode =";
				selQuery=selQuery+"'"+auth_modulecode+"' AND auth_prgrptqry ='"+auth_prgrptqry+"' )";
				selQuery=selQuery+" UNION SELECT  "+auth_entryno+" autt_entryno,prgh_code "; 
				selQuery=selQuery+" autt_authcode,prgh_title,'0'  autt_add,'0' autt_modify,'0'";
				selQuery=selQuery+" autt_delete,'0' autt_auth,'0' autt_view,null autt_authstr FROM";
				selQuery=selQuery+" program_mst_gen WHERE prgh_module ='"+ auth_modulecode +"' AND ";
				selQuery=selQuery+" prgh_type ='"+ auth_prgrptqry +"' AND prgh_code";
				selQuery=selQuery+" NOT IN (SELECT autt_authcode FROM  authority_tlr_gen WHERE";
				selQuery=selQuery+" autt_entryno = (SELECT MAX(auth_entryno) ";
				selQuery=selQuery+" FROM authority_hdr_gen WHERE auth_usrgrpcode='"+auth_usrgrpcode+"'";
				selQuery=selQuery+" AND auth_modulecode='"+ auth_modulecode+"'";
				selQuery=selQuery+" AND auth_prgrptqry='"+auth_prgrptqry+"')) ";
				setZeroValueFlag = "y";
				newExecuteQuery('authority_tlr_gen','nill',"jsplib/exeLoadData.jsp","n",moduleName,'detail',selQuery);
				exeQryFlag=0;
			}
			else
			{
				document.getElementById("prog").style.display='none';
				document.getElementById("role").style.display='';
				var selQuery=" SELECT "+auth_entryno+" autl_entryno,rom_code ";
				selQuery=selQuery+" autl_code,rom_name autl_name,";
				selQuery=selQuery+" DECODE(nvl(autl_assign,'N'),'N','0','1') ";
				selQuery=selQuery+" FROM  authority_tll_gen,rolemst_gen WHERE";
				selQuery=selQuery+" autl_code=rom_code AND autl_entryno = (SELECT";
				selQuery=selQuery+" MAX(auth_entryno) FROM authority_hdr_gen WHERE";
				selQuery=selQuery+" auth_usrgrpcode = '"+auth_usrgrpcode+"'  AND auth_modulecode =";
				selQuery=selQuery+"'"+auth_modulecode+"' AND auth_prgrptqry ='G' )";
				selQuery=selQuery+" UNION SELECT  "+auth_entryno+" autl_entryno,rom_code autl_code"; 
				selQuery=selQuery+" ,rom_name autl_name,'0'  autl_assign FROM ";
				selQuery=selQuery+" rolemst_gen WHERE ";
				selQuery=selQuery+" rom_code NOT IN (SELECT autl_code FROM  authority_tll_gen WHERE";
				selQuery=selQuery+" autl_entryno = (SELECT MAX(auth_entryno) ";
				selQuery=selQuery+" FROM authority_hdr_gen WHERE auth_usrgrpcode='"+auth_usrgrpcode+"'";
				selQuery=selQuery+" AND auth_modulecode='"+ auth_modulecode+"'";
				selQuery=selQuery+" AND auth_prgrptqry='G')) ";
				setZeroValueFlag = "y";
				newExecuteQuery('authority_tll_gen','nill',"jsplib/exeLoadData.jsp","n",moduleName,'detail',selQuery);
				exeQryFlag=0;
			}
		}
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
			if(auth_string.indexOf('A')==-1)
			{
				auth_string=auth_string+"A";
				gridObject.cells(rowId,getColumnNo(gridObject,'autt_authstr')).setValue(auth_string);
			}
		}
		else
		{
			if(auth_string.indexOf('A')!=-1)
			{
				auth_string=auth_string.replace("A","");
				gridObject.cells(rowId,getColumnNo(gridObject,'autt_authstr')).setValue(auth_string);
		
			}
		}
	}
	if(getColumnNo(gridObject,"autt_modify")==cellInd)
	{
		if(state)
		{
			if(auth_string.indexOf('M')==-1)
			{
				auth_string=auth_string+"M";
				gridObject.cells(rowId,getColumnNo(gridObject,'autt_authstr')).setValue(auth_string)
			}
		}
		else
		{
			if(auth_string.indexOf('M')!=-1)
			{
				auth_string=auth_string.replace("M","");
				gridObject.cells(rowId,getColumnNo(gridObject,'autt_authstr')).setValue(auth_string);
			}
		}
	}
	if(getColumnNo(gridObject,"autt_delete")==cellInd)
	{
		if(state)
		{
			if(auth_string.indexOf('D')==-1)
			{
				auth_string=auth_string+"D";
				gridObject.cells(rowId,getColumnNo(gridObject,'autt_authstr')).setValue(auth_string)
			}
		}
		else
		{
			if(auth_string.indexOf('D')!=-1)
			{
				auth_string=auth_string.replace("D","");
				gridObject.cells(rowId,getColumnNo(gridObject,'autt_authstr')).setValue(auth_string);
			}
		}
	}
	if(getColumnNo(gridObject,"autt_auth")==cellInd)
	{
		if(state)
		{
			if(auth_string.indexOf('U')==-1)
			{
				auth_string=auth_string+"U";
				gridObject.cells(rowId,getColumnNo(gridObject,'autt_authstr')).setValue(auth_string)
			}
		}
		else
		{
			if(auth_string.indexOf('U')!=-1)
			{
				auth_string=auth_string.replace("U","");
				gridObject.cells(rowId,getColumnNo(gridObject,'autt_authstr')).setValue(auth_string);
			}
		}
	}
	if(getColumnNo(gridObject,"autt_view")==cellInd)
	{
		if(state)
		{
			if(auth_string.indexOf('V')==-1)
			{
				auth_string=auth_string+"V";
				gridObject.cells(rowId,getColumnNo(gridObject,'autt_authstr')).setValue(auth_string)
			}
		}
		else
		{
			if(auth_string.indexOf('V')!=-1)
			{
				auth_string=auth_string.replace("V","");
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
	document.getElementById("auth_entrystatus").value='A';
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
		
	 //setZeroValue('authority_tlr_gen');
	}
	if(tableName=='authority_tll_gen')
	{
		setZeroValueFlag = "y";
	 //setZeroValue('authority_tll_gen');
	}
}

function selectAll(field,columnName)
{
	var gridObj = getGridObject('authority_tlr_gen');
	var state=document.getElementById(field).checked;
	var rows=gridObj.getRowsNum();
	var company = document.getElementById('company').value;
	
	if(state)
	{
		for(var no=1;no<=rows;no++)
		{
			gridObj.selectRow(no,true);
			dummyInsDel();
			gridObj.cells(no,getColumnNo(gridObj,columnName)).setValue(1);
			extraDoOnCheck(no,getColumnNo(gridObj,columnName),state);
		}
	}
	else
	{
		for(var no=1;no<=rows;no++)
		{
			gridObj.selectRow(no,true);
			dummyInsDel();
			gridObj.cells(no,getColumnNo(gridObj,columnName)).setValue(0);
			extraDoOnCheck(no,getColumnNo(gridObj,columnName),state);
		}
	}
}