var columnStr="";
var dataformatcoltlrObj="";
var dataformatvaltlrObj="";
var driver_type = "";
var diver_id = "";
var diver_title = "";
var diver_user = "";
var diver_dblink = "";
var qurybuilddeftlr_obj = "";
var column_name  = "";

function getDataFromDriverId(driver_type)
{
	if(driver_type == 'D')
	{
		var qry_driverd="select DBD_DRIVERID, DBD_TITLE, DBD_DATABASE, DBD_USER, DBD_DBLINK from dbdrivers where DBD_DRIVERTYPE = 'D'";
		newExecuteQuery("dbdrivers","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_driverd);
		var rows = getResultRowData.split("#");
		var row_data = rows[1].split("~");
		document.getElementById("dbd_driverid").value = row_data[0];
		document.getElementById("dbd_driverid").readOnly = true;
		diver_id = row_data[0];
		document.getElementById("dbd_title").value = row_data[1];
		document.getElementById("dbd_title").readOnly = true;
		diver_title = row_data[1];
		document.getElementById("dbd_database").value = row_data[2];
		document.getElementById("dbd_database").disabled = true;
		document.getElementById("dbd_user").value = row_data[3];
		diver_user = row_data[3];
		document.getElementById("dbd_dblink").value = row_data[4];
		diver_dblink = row_data[4];
	}
	else
	{
		diver_id = document.getElementById("dbd_driverid").value;
		var qry_driverd="select DBD_DRIVERID, DBD_TITLE, DBD_DATABASE, DBD_USER, DBD_DBLINK from dbdrivers where DBD_DRIVERTYPE = 'O' AND DBD_DRIVERID = '"+diver_id+"' ";
		newExecuteQuery("dbdrivers","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_driverd);
		
		var rows = getResultRowData.split("#");
		var row_data = rows[1].split("~");
		document.getElementById("dbd_driverid").value = row_data[0];
		document.getElementById("dbd_driverid").readOnly = true;
		diver_id = row_data[0];
		document.getElementById("dbd_title").value = row_data[1];
		document.getElementById("dbd_title").readOnly = true;
		diver_title = row_data[1];
		document.getElementById("dbd_database").value = row_data[2];
		document.getElementById("dbd_database").disabled = true;
		document.getElementById("dbd_user").value = row_data[3];
		diver_user = row_data[3];
		document.getElementById("dbd_dblink").value = row_data[4];
		diver_dblink = row_data[4];
	}	
}



function extraOnProgramLoad()
{
	document.getElementById('Delete_Entry').style.display = '';
	qurybuilddeftlr_obj = getGridObject('qurybuilddeftlr');
	var driver_type = document.getElementById("dbd_drivertype").value;
	getDataFromDriverId(driver_type);
}

function extraOnFieldFocus(currentObject)
{
	if(currentObject.id == "qrybddef_tablecode")
	{
		driver_type = document.getElementById("dbd_drivertype").value;
		getDataFromDriverId(driver_type);
		var diver_id = document.getElementById("dbd_driverid").value;
		var dblink = document.getElementById("dbd_dblink").value;
		if(dblink == "")
		dblink = 'x';
		
		var user = document.getElementById("dbd_user").value;
		var qryfor_usertables="select getLovQuery('"+diver_id+"','"+dblink+"') from dual";
		newExecuteQuery("qurybuilddefhdr","","jsplib/exeLoadData.jsp","n","MAN",'master',qryfor_usertables);
		var dynamic_qry_table = "select object_name,(select qrybddef_tablename from qurybuilddefhdr where qrybddef_tablecode=object_name), ";
		dynamic_qry_table = dynamic_qry_table + " decode(object_type,'TABLE','T','VIEW','T') ";
		dynamic_qry_table = dynamic_qry_table + " from allobj_"+diver_id+" where owner = '"+user+"' and OBJECT_TYPE IN('TABLE','VIEW') ";
		dynamic_qry_table = dynamic_qry_table + " and object_name not in (select tablecode from nottoshowtables where upper(userid) = upper('"+user+"')) order by 1 ";
		document.getElementById("qry_usertables").value = dynamic_qry_table;
	}
}

function extraOnFieldBlur(currentObject)
{
	var table_name = "";
	if(currentObject.id == "dbd_drivertype")
	{
		var driver_type = document.getElementById("dbd_drivertype").value;
		if(driver_type == 'O')
		{
			document.getElementById("dbd_driverid").readOnly = false;
			document.getElementById("dbd_driverid").value = "";
			document.getElementById("dbd_title").readOnly = false;
			document.getElementById("dbd_title").value = "";
			document.getElementById("dbd_driverid").focus();
		}
	}
	
	if(currentObject.id == "qrybddef_tablecode" && currentObject.value!='')
	{
		table_name = currentObject.value;
		var dynamic_qry_count = "select count(*) from allobj_"+diver_id+" where owner = '"+diver_user+"' and OBJECT_TYPE IN('TABLE','VIEW') and object_name = '"+table_name+"'";
		newExecuteQuery("qurybuilddefhdr","","jsplib/exeLoadData.jsp","n","MAN",'master',dynamic_qry_count);
		if(getResultData > 0)
		{
			var qry_cnt="select count(*) from defrepqrymaptlr where drqm_tablecode='"+table_name+"'";
			newExecuteQuery("defrepqrymaptlr","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_cnt);
			if(getResultData>0)
			{
				document.getElementById("qrybddef_aliastablename").disabled = true;
			}
		}
		else
		{
			alert("Table Code Not Found");
			validFieldFlag=1;
			validFlag=1;
			currentObject.focus();
			currentObject.value = "";
			return false;
		}
		
	}
	if(currentObject.id=='qrybddef_aliastablename' && currentObject.value!='')
	{ 
		
		var qrybddef_aliastablenameStr=currentObject.value;
		var qrybddef_tablecodeStr=document.getElementById("qrybddef_tablecode").value;
		var qry="select qrybddef_aliastablename from qurybuilddefhdr where qrybddef_tablecode!='"+qrybddef_tablecodeStr+"'";
		newExecuteQuery("qurybuilddefhdr","","jsplib/exeLoadData.jsp","n","MAN",'master',qry);
		var dtfrmt=getResultRowData;
		var instr=dtfrmt.split("#");
		if(getResultRowData.indexOf("#"+qrybddef_aliastablenameStr+"#")!=-1)
		{
			showAlert("Duplicate Alias Name! Please Give Another Alias","","",1);
			validFieldFlag=1;
			validFlag=1;
			currentObject.focus();
			return false;
		}
	}
	
	if(currentObject.id == "qrybddef_tablename")
	{
		if(currentObject.value == " ")
		{
			alert("Space Not Allowed");
			validFieldFlag=1;
			validFlag=1;
			currentObject.focus();
			return false;
		}
	}
}
function extraDoOnCheck(rowId, cellInd, state)
{
}
function preValidation(gridobj,rowno,colno,colnm,colval)
{
	//cursor on first editable column of last row at that time if validation not required of that column 
	//then this last row delete using this doOnPreValidation function can do
	var status=doOnPreValidation(gridobj,rowno,colno,colnm,colval); 
	return status;
}

function doOnExtraCellFocus(gridobj,rowno,colno,colnm,colval)
{
}

function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
{
	var status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval);
	
	 if(colnm == 'column_name' && exeQryFlag == 0)
	 {
		var column_alias = qurybuilddeftlr_obj.cells(qurybuilddeftlr_obj.getSelectedId(),getColumnNo(qurybuilddeftlr_obj,'column_alias')).getValue();
		var tablecode    = document.getElementById('qrybddef_tablecode').value;
		if(isBlank(colval))
		{
			var chkcolumn_query = "select count(cnt) from ";
            chkcolumn_query =  chkcolumn_query + " ( ";
            chkcolumn_query =  chkcolumn_query + "     select count(*) cnt from DEFREPQRYMAPTLR where DRQM_TABLECODE||'.'||DRQM_COLOMNCODE = '"+tablecode+"."+column_alias+"' ";
            chkcolumn_query =  chkcolumn_query + "     union ";
            chkcolumn_query =  chkcolumn_query + "     select count(*) cnt from DATAFILTERMAP where DFM_TABLECODE||'.'||DFM_COLUMNCODE = '"+tablecode+"."+column_alias+"' ";
            chkcolumn_query =  chkcolumn_query + "     union ";
            chkcolumn_query =  chkcolumn_query + "     select count(*) cnt from GROUPINGSETS where instr(GS_GROUP1, '"+tablecode+"."+column_alias+"' , 1) > 0  ";
            chkcolumn_query =  chkcolumn_query + "     or instr(GS_GROUP2, '"+tablecode+"."+column_alias+"', 1) > 0 ";
            chkcolumn_query =  chkcolumn_query + "     or instr(GS_GROUP3, '"+tablecode+"."+column_alias+"', 1) > 0 ";
            chkcolumn_query =  chkcolumn_query + "     or instr(GS_GROUP4, '"+tablecode+"."+column_alias+"', 1) > 0 ";
            chkcolumn_query =  chkcolumn_query + "     or instr(GS_GROUP5, '"+tablecode+"."+column_alias+"', 1) > 0 ";
            chkcolumn_query =  chkcolumn_query + "     union "; 
            chkcolumn_query =  chkcolumn_query + "     select count(*) cnt from REPQRY_TBLJOINCOND where instr(TBLCOLUMN1, '"+tablecode+"."+column_alias+"', 1) > 0 ";
            chkcolumn_query =  chkcolumn_query + "     or instr(JOINCOLUMN1, '"+tablecode+"."+column_alias+"', 1) > 0 ";
            chkcolumn_query =  chkcolumn_query + "     or instr(TBLCOLUMN2, '"+tablecode+"."+column_alias+"', 1) > 0 ";
            chkcolumn_query =  chkcolumn_query + "     or instr(JOINCOLUMN2, '"+tablecode+"."+column_alias+"', 1) > 0 ";
            chkcolumn_query =  chkcolumn_query + "     or instr(TBLCOLUMN3, '"+tablecode+"."+column_alias+"', 1) > 0 ";
            chkcolumn_query =  chkcolumn_query + "     or instr(JOINCOLUMN3, '"+tablecode+"."+column_alias+"', 1) > 0 ";
            chkcolumn_query =  chkcolumn_query + "     or instr(TBLCOLUMN4, '"+tablecode+"."+column_alias+"', 1) > 0  ";
            chkcolumn_query =  chkcolumn_query + "     or instr(JOINCOLUMN4, '"+tablecode+"."+column_alias+"', 1) > 0 ";
            chkcolumn_query =  chkcolumn_query + "     or instr(TBLCOLUMN5, '"+tablecode+"."+column_alias+"', 1) > 0 ";
            chkcolumn_query =  chkcolumn_query + "     or instr(JOINCOLUMN5, '"+tablecode+"."+column_alias+"', 1) > 0 ";
            chkcolumn_query =  chkcolumn_query + " ) ";
            chkcolumn_query =  chkcolumn_query + " where cnt > 0 ";			
			newExecuteQuery("chktable_query","chktable_query","jsplib/exeLoadData.jsp","n","MAN",'master',chkcolumn_query);
			
			var retCount = Number(getResultData);
			if(retCount > 0)
			{
				alert("Column Alias Is Used In Query Definition, So It Is Not Allowed To Remove");	
				cellval = column_name; 
				return true;
			}
		}
	 }
	return status;
}

function doOnRowSelected(id)
{
	document.getElementById('Delete_Row').style.display = 'none';
	doOnRowSelected_V1(this);
	if(this == qurybuilddeftlr_obj)
	   column_name  = qurybuilddeftlr_obj.cells(qurybuilddeftlr_obj.getSelectedId(),getColumnNo(qurybuilddeftlr_obj,'column_name')).getValue();	
	document.getElementById('Delete_Row').style.display = 'none';
}

function myKeyListener(ev,sad)
{
  return;
}

function save_fun()
{  	
	var qr="select count(*) from qurybuilddefhdr where qrybddef_tablecode='"+document.getElementById('qrybddef_tablecode').value+"'";
	newExecuteQuery("","","jsplib/exeLoadData.jsp","n","MAN",'master',qr);
	var f=Number(getResultData);
	if(Number(f)>0)
	{
		exeQryFlag=1;
	}
	else
	{
		exeQryFlag=0;
	}
	//console.log(exeQryFlag);
	doOnSave();
}

function afterExecuteQuery(tableName)
{   
	document.getElementById('Delete_Row').style.display = 'none';
	document.getElementById('Delete_Entry').style.display = '';
	if(tableName == "qurybuilddefhdr")
	{
		var tbnm=document.getElementById('qrybddef_tablecode').value;
		var alias_tblnm=document.getElementById('qrybddef_aliastablename').value;
		var qry_cnt = "select count(*) from QURYBUILDDEFTLR where TABLE_CODE = '"+tbnm+"' ";
		newExecuteQuery("QURYBUILDDEFTLR","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_cnt);
		var cnt_row = getResultData;
		
		if(cnt_row>0)
		{
			//if new column added to original table then insert that column to qurybuilddeftlr table
			var qry_check_col = "";
			if(diver_dblink!='')
			{
				qry_check_col = "select column_name from all_tab_cols@"+diver_dblink+" where table_name = '"+tbnm+"' and owner='"+diver_user+"' and column_name not in (select COLUMN_CODE from qurybuilddeftlr where TABLE_CODE = '"+tbnm+"')";
			}
			else
			{
				qry_check_col = "select column_name from all_tab_cols where table_name = '"+tbnm+"' and owner='"+diver_user+"' and column_name not in (select COLUMN_CODE from qurybuilddeftlr where TABLE_CODE = '"+tbnm+"')";
			}
			newExecuteQuery("qurybuilddeftlr","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_check_col);
			var new_colName = getResultRowData;
			if(getResultData!="")
			{
				var col_name = new_colName.split("#");
				for(var i=1;i<col_name.length-1;i++)
				{
					var qry_insert = "insert into qurybuilddeftlr(TABLE_CODE, COLUMN_CODE, COLUMN_NAME, COLUMN_COND, ALIASTABLENAME, COLUMN_ALIAS) values('"+tbnm+"', '"+col_name[i]+"', '', 'N', '"+alias_tblnm+"', '"+col_name[i]+"') ";
					newExecuteQuery("qurybuilddeftlr","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_insert);
				}
			}
		}
	}
	
	
	if(exeQryFlag==1)
	{
		document.getElementById('showdata').style.display='none';
	}
	
	document.getElementById('dbd_drivertype').value = driver_type;//'D';
	document.getElementById("dbd_driverid").value = diver_id;
	document.getElementById("qrybddef_dbdriver").value = diver_id;
	document.getElementById("dbd_title").value = diver_title;
}
 
function onTabInt()
{
	//data_tabbar.setOnSelectHandler(tabSelect);
}
function tabSelect(clickTab,exitTab)
{
	return true;
}
function showvalue()
{
	var ent_by=document.getElementById('qrybddef_entby').value;
	var ent_dt=document.getElementById('qrybddef_entdt').value;
	var table_name=document.getElementById('qrybddef_tablecode').value;
	var alias_tblnm=document.getElementById('qrybddef_aliastablename').value;
	if(diver_dblink == "")
	{
		diver_dblink = 'x';
	}
	
	var qryfor_allcolumns="select getTableColumn('"+table_name+"','"+diver_dblink+"') from dual";
	newExecuteQuery("qurybuilddefhdr","","jsplib/exeLoadData.jsp","n","MAN",'master',qryfor_allcolumns);
	
	var grid_qry = "select '"+table_name+"' table_code,column_name column_code,'' column_name,'0' column_cond,column_name column_alias,'"+alias_tblnm+"' aliastablename, '"+ent_dt+"' entdt, '"+ent_by+"' entby from allcols_"+table_name+" where owner = '"+diver_user+"' and TABLE_NAME = '"+table_name+"' ";
	
	setZeroValueFlag = "y";
	newExecuteQuery("qurybuilddeftlr",'nill',"jsplib/exeLoadData.jsp","n","MAN",'detail',grid_qry);
	dummyInsDel();
	alert("Processing Completed!");		
	
}

function extraOnDeleteEntry()
{
	setPropertyValue('qurybuilddefhdr','','deleteAllow','y');
	setPropertyValue('qurybuilddeftlr','','deleteAllow','y');
	setPropertyValue('qurybuilddefhdr','','deleteValidateQuery','y');
	setPropertyValue('qurybuilddeftlr','','deleteValidateQuery','y');
	return true;	
}



function beforeDeleteEntry()
{
	var tablecode    = document.getElementById('qrybddef_tablecode').value;
	var chktable_query = "select count(cnt) from ";
	chktable_query =  chktable_query + " ( ";
	chktable_query =  chktable_query + "     select count(*) cnt from DEFREPQRYMAPTLR where DRQM_TABLECODE = '"+tablecode+"' ";
	chktable_query =  chktable_query + "     union ";
	chktable_query =  chktable_query + "     select count(*) cnt from DATAFILTERMAP where DFM_TABLECODE = '"+tablecode+"' ";
	chktable_query =  chktable_query + "     union ";
	chktable_query =  chktable_query + "     select count(*) cnt from GROUPINGSETS where instr(GS_GROUP1, '"+tablecode+"' , 1) > 0  ";
	chktable_query =  chktable_query + "     or instr(GS_GROUP2, '"+tablecode+"', 1) > 0 ";
	chktable_query =  chktable_query + "     or instr(GS_GROUP3, '"+tablecode+"', 1) > 0 ";
	chktable_query =  chktable_query + "     or instr(GS_GROUP4, '"+tablecode+"', 1) > 0 ";
	chktable_query =  chktable_query + "     or instr(GS_GROUP5, '"+tablecode+"', 1) > 0 ";
	chktable_query =  chktable_query + "     union "; 
	chktable_query =  chktable_query + "     select count(*) cnt from REPQRY_TBLJOINCOND where instr(TBLCOLUMN1, '"+tablecode+"', 1) > 0 ";
	chktable_query =  chktable_query + "     or instr(JOINCOLUMN1, '"+tablecode+"', 1) > 0 ";
	chktable_query =  chktable_query + "     or instr(TBLCOLUMN2,  '"+tablecode+"', 1) > 0 ";
	chktable_query =  chktable_query + "     or instr(JOINCOLUMN2, '"+tablecode+"', 1) > 0 ";
	chktable_query =  chktable_query + "     or instr(TBLCOLUMN3,  '"+tablecode+"', 1) > 0 ";
	chktable_query =  chktable_query + "     or instr(JOINCOLUMN3, '"+tablecode+"', 1) > 0 ";
	chktable_query =  chktable_query + "     or instr(TBLCOLUMN4,  '"+tablecode+"', 1) > 0  ";
	chktable_query =  chktable_query + "     or instr(JOINCOLUMN4, '"+tablecode+"', 1) > 0 ";
	chktable_query =  chktable_query + "     or instr(TBLCOLUMN5,  '"+tablecode+"', 1) > 0 ";
	chktable_query =  chktable_query + "     or instr(JOINCOLUMN5, '"+tablecode+"', 1) > 0 ";
	chktable_query =  chktable_query + " ) ";
	chktable_query =  chktable_query + " where cnt > 0 ";
	newExecuteQuery("chktable_query","chktable_query","jsplib/exeLoadData.jsp","n","MAN",'master',chktable_query);
	
	var retCount = Number(getResultData);
	if(retCount > 0)
	{
		setPropertyValue('qurybuilddefhdr','','deleteAllow','n');
		setPropertyValue('qurybuilddeftlr','','deleteAllow','n');
		setPropertyValue('qurybuilddefhdr','','deleteValidateQuery','n');
		setPropertyValue('qurybuilddeftlr','','deleteValidateQuery','n');
		alert("Table Code Present In Query Definition , So It Is Not Allowed To Delete This Entry");	
		return false;
	}
return true;
}

