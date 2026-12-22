var flag=0;
var authority_mstObj="";
var cnt=0;
function extraOnProgramLoad()
{	try{
		authority_mstObj=getGridObject("authority_mst");
		var filter="#text_filter,#text_filter,#text_filter,#text_filter,#text_filter,";
		filter=filter+"#master_checkbox,#master_checkbox,#master_checkbox,#master_checkbox,#master_checkbox,#text_filter,#text_filter,#text_filter,#text_filter";
		authority_mstObj.attachHeader(filter);
	}
	catch(e){}
	
	
}

function extraOnFieldFocus(curObj)
{

}

function extraOnFieldBlur(curObj)
{  
	if((curObj.id=="auth_user" || curObj.id=="auth_modulecode") && !isBlank(curObj.value))
	{
		curObj.readOnly=true;
	}
	if(curObj.id=="auth_prgrptqry"  && !isBlank(curObj.value))
	{
		curObj.disabled=true;
		setColumnWidth('authority_mst','aum_add',100);
		setColumnWidth('authority_mst','aum_modify',100);
		setColumnWidth('authority_mst','aum_delete',100);
		setColumnWidth('authority_mst','aum_auth',100);
		if(curObj.value=="Q" || curObj.value=="R")
		{
			setColumnWidth('authority_mst','aum_add',0);
			setColumnWidth('authority_mst','aum_modify',0);
			setColumnWidth('authority_mst','aum_delete',0);
			setColumnWidth('authority_mst','aum_auth',0);
		}
		var auth_user=document.getElementById("auth_user").value;
		var auth_modulecode=document.getElementById("auth_modulecode").value;
		var auth_prgrptqry=curObj.value;
		if(flag==0)
		{
			flag=1;
			var selCntQuery=" SELECT count(1) cnt FROM  authority_mst";
			selCntQuery=selCntQuery+" WHERE aum_user = '"+auth_user+"' and ";
			selCntQuery=selCntQuery+" aum_module='"+auth_modulecode+"' AND aum_progtype ='"+auth_prgrptqry+"' ";
			newExecuteQuery('authority_mst','aum_progcode',"jsplib/exeLoadData.jsp","n",moduleName,'master',selCntQuery);

			// selProgQuery assing program_mst_gen query
			//alert(program_mst_genQry);
			if(getResultData=="0")
			{
				var program_mst_genQry=" SELECT  '"+auth_user+"' aum_user,'"+auth_modulecode+"' aum_module,'"+auth_prgrptqry+"' aum_progtype,";
				program_mst_genQry=program_mst_genQry+" prgh_code aum_progcode,prgh_title,"; 
				program_mst_genQry=program_mst_genQry+" '0'  aum_add,'0' aum_view,'0' aum_delete,'0' aum_auth,'0' aum_modify,null aum_authstr";
				program_mst_genQry=program_mst_genQry+" FROM program_mst_gen ";
				program_mst_genQry=program_mst_genQry+" WHERE prgh_module ='"+ auth_modulecode +"'";
				program_mst_genQry=program_mst_genQry+" and prgh_type ='"+ auth_prgrptqry +"' order by aum_progcode";
				setZeroValueFlag='y';
				// if record not exist in all authority_mst then all record fetch from program_mst_gen records of given user,module,prog type
				newExecuteQuery('authority_mst','nill',"jsplib/exeLoadData.jsp","n",moduleName,'detail',program_mst_genQry);
				exeQryFlag=0;
			}//end if(getResultData==0)
			else //start else
			{
				var authority_mstQry=" SELECT aum_user,aum_module,aum_progtype,prgh_code aum_progcode,prgh_title,";
				authority_mstQry=authority_mstQry+" DECODE(INSTR(nvl(aum_authstr,'X'),'A'),0,'0','1') aum_add,";
				authority_mstQry=authority_mstQry+" DECODE(INSTR(nvl(aum_authstr,'X'),'V'),0,'0','1') aum_view,";
				authority_mstQry=authority_mstQry+" DECODE(INSTR(nvl(aum_authstr,'X'),'D'),0,'0','1') aum_delete,";
				authority_mstQry=authority_mstQry+" DECODE(INSTR(nvl(aum_authstr,'X'),'U'),0,'0','1') aum_auth,";
				authority_mstQry=authority_mstQry+" DECODE(INSTR(nvl(aum_authstr,'X'),'M'),0,'0','1') aum_modify,aum_authstr ";
				authority_mstQry=authority_mstQry+" FROM  authority_mst,program_mst_gen ";
				authority_mstQry=authority_mstQry+" WHERE aum_progcode=prgh_code and aum_module =prgh_module and aum_progtype=prgh_type ";
				authority_mstQry=authority_mstQry+" and aum_user = '"+auth_user+"' and aum_module='"+auth_modulecode+"'";
				authority_mstQry=authority_mstQry+" and aum_progtype ='"+auth_prgrptqry+"' ";
				setZeroValueFlag='n';
				// if record exist in all authority_mst then all record fetch from authority_mst records of given user,module,prog type
				newExecuteQuery('authority_mst','nill',"jsplib/exeLoadData.jsp","n",moduleName,'detail',authority_mstQry);
				exeQryFlag=1;
			}//end else
		}//end if(flag==0)
	}//end if(curObj.id=="auth_prgrptqry" && !isBlank(curObj.value))
}

function extraDoOnCheck(rowId, cellInd, state)
{
	var auth_string=authority_mstObj.cells(rowId,getColumnNo(authority_mstObj,'aum_authstr')).getValue();
	
	if(getColumnNo(authority_mstObj,"aum_add")==cellInd)
	{
		if(state)
		{
			if(auth_string.indexOf('A')==-1)
			{
			auth_string=auth_string+"A";
			authority_mstObj.cells(rowId,getColumnNo(authority_mstObj,'aum_authstr')).setValue(auth_string);
			}
		}
		else
		{
			if(auth_string.indexOf('A')!=-1)
			{
			auth_string=auth_string.replace("A","");
			authority_mstObj.cells(rowId,getColumnNo(authority_mstObj,'aum_authstr')).setValue(auth_string);
		
			}
		}
	}
	if(getColumnNo(authority_mstObj,"aum_modify")==cellInd)
	{
		if(state)
		{
			if(auth_string.indexOf('M')==-1)
			{
			auth_string=auth_string+"M";
			authority_mstObj.cells(rowId,getColumnNo(authority_mstObj,'aum_authstr')).setValue(auth_string)
			}
		}
		else
		{
			if(auth_string.indexOf('M')!=-1)
			{
			auth_string=auth_string.replace("M","");
			authority_mstObj.cells(rowId,getColumnNo(authority_mstObj,'aum_authstr')).setValue(auth_string);
		
			}
		}
	}
	if(getColumnNo(authority_mstObj,"aum_delete")==cellInd)
	{
		if(state)
		{
			if(auth_string.indexOf('D')==-1)
			{
			auth_string=auth_string+"D";
			authority_mstObj.cells(rowId,getColumnNo(authority_mstObj,'aum_authstr')).setValue(auth_string)
			}
		}
		else
		{
			if(auth_string.indexOf('D')!=-1)
			{
			auth_string=auth_string.replace("D","");
			authority_mstObj.cells(rowId,getColumnNo(authority_mstObj,'aum_authstr')).setValue(auth_string);
		
			}
		}
	}
	if(getColumnNo(authority_mstObj,"aum_auth")==cellInd)
	{
		if(state)
		{
			if(auth_string.indexOf('U')==-1)
			{
			auth_string=auth_string+"U";
			authority_mstObj.cells(rowId,getColumnNo(authority_mstObj,'aum_authstr')).setValue(auth_string)
			}
		}
		else
		{
			if(auth_string.indexOf('U')!=-1)
			{
			auth_string=auth_string.replace("U","");
			authority_mstObj.cells(rowId,getColumnNo(authority_mstObj,'aum_authstr')).setValue(auth_string);
		
			}
		}
	}
	if(getColumnNo(authority_mstObj,"aum_view")==cellInd)
	{
		if(state)
		{
			if(auth_string.indexOf('V')==-1)
			{
			auth_string=auth_string+"V";
			authority_mstObj.cells(rowId,getColumnNo(authority_mstObj,'aum_authstr')).setValue(auth_string)
			}
		}
		else
		{
			if(auth_string.indexOf('V')!=-1)
			{
			auth_string=auth_string.replace("V","");
			authority_mstObj.cells(rowId,getColumnNo(authority_mstObj,'aum_authstr')).setValue(auth_string);
		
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
	doOnSave();  
	/*var baseurl=document.URL;
	var projectName=baseurl.split("/");
	projectName=projectName[3];
	var projectNameLength=projectName.length;
	var path=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"/";
	formurl=path+"jsplib/login.jsp";
	location.replace(formurl);*/
}

function afterExecuteQuery(tableName)
{
	if(tableName=="authority_mst")
	{
			var auth_user=document.getElementById("auth_user").value;
			var auth_modulecode=document.getElementById("auth_modulecode").value;
			var auth_prgrptqry=document.getElementById("auth_prgrptqry").value;

			var gridColumnValue=authority_mstObj.collectValues(getColumnNo(authority_mstObj,"aum_progcode"));
//			gridColumnValue=gridColumnValue.replace(/,/g,"','");
			gridColumnValue="',"+gridColumnValue+",'";
			var program_mst_genQry=" SELECT  '"+auth_user+"' aum_user,'"+auth_modulecode+"' aum_module,'"+auth_prgrptqry+"' aum_progtype,";
			program_mst_genQry=program_mst_genQry+" prgh_code aum_progcode,prgh_title,"; 
			program_mst_genQry=program_mst_genQry+" '0'  aum_add,'0' aum_modify,'0' aum_delete,'0' aum_auth,'0' aum_view,null aum_authstr";
			program_mst_genQry=program_mst_genQry+" FROM program_mst_gen ";
			program_mst_genQry=program_mst_genQry+" WHERE prgh_module ='"+ auth_modulecode +"'";
			program_mst_genQry=program_mst_genQry+" and prgh_type ='"+ auth_prgrptqry +"' ";
			program_mst_genQry=program_mst_genQry+" and instr("+gridColumnValue+", ','||prgh_code||',')=0 order by aum_progcode";
//			program_mst_genQry=program_mst_genQry+" and prgh_code not in("+gridColumnValue+")";
			// if new record add in program_mst_gen then fetch records from program_mst_gen records of given user,module,prog type
			newExecuteQuery('authority_mst','aum_progcode',"jsplib/exeLoadData.jsp","n",moduleName,'master',program_mst_genQry);
			getResultRowData=getResultRowData.replace(/~/g,",");
			var allRowData=getResultRowData.split("#");
			for(var rowCnt=1;rowCnt<allRowData.length-1;rowCnt++)
			{
				var curRowData=allRowData[rowCnt];
				if(!isBlank(curRowData))
				{
					curRowData=curRowData+",,0";
					addOneRow(authority_mstObj,curRowData,"");
				}
			}//end for(var rowCnt=1;rowCnt<allRowData.length-1;rowCnt++)
	}
}