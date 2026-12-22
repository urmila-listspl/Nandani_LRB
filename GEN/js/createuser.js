var qry="";
var data="";
var usernm="",dblink="";
var usersmstgen_obj = "";
var entby="",entdate="";


function extraOnProgramLoad()
{
	
	
	usersmstgen_obj = getGridObject("users_mst_gen");
	
	qry = "select DBD_USER, DBD_DBLINK from DBDRIVERS where DBD_DRIVERID = (select QRYBDDEF_DBDRIVER from QURYBUILDDEFHDR where QRYBDDEF_TABLECODE = 'USERSMSTR')";
	newExecuteQuery('dummy','', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
	data = getResultData.split("~");
	
	if(!isBlank(data[0]))
	usernm = data[0] + ".";
	
	if(!isBlank(data[1]))
	dblink = "@" + data[1];
	
	
	entby = document.getElementById("entryby").value;
	entdate = document.getElementById("entrydate").value;
	//alert(entdate);
	
	//qry = "select USM_CODE usm_initials, USM_CODE usm_code, USM_NAME usm_name, USM_PASSWORD usm_password, '0' usm_alreadyinserted, '0' usm_importorupdate, 'LIST' usm_entryby, '12-08-2015' usm_entrydate from "+usernm+"usersmstr"+dblink+" where USM_ENBORDSB = 'E'";
	
	/*qry = "select usm_status from users_mst_gen where usm_code in (select usm_code from "+usernm+"usersmstr"+dblink+" where usm_enbordsb = 'D')";
	newExecuteQuery('dummy1','', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
	var usstatus = getResultData;
	alert(usstatus+" "+getResultData);*/
	qry = "update USERS_MST_GEN set USM_PREVSTATUS = USM_STATUS  where USM_CODE IN (select USM_CODE from #usersmstr# where USM_ENBORDSB = 'D') and USM_STATUS <>  'CC'";
	newExecuteQuery('dummy1','', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
	
	
	qry = "update USERS_MST_GEN set  USM_STATUS = 'CC' where USM_CODE IN (select USM_CODE from #usersmstr# where USM_ENBORDSB = 'D')";
	newExecuteQuery('dummy1','', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
	//alert(getResultData);
	
	qry = "update USERS_MST_GEN set  USM_ENTRYSTATUS = USM_STATUS  where USM_CODE IN (select USM_CODE from #usersmstr# where USM_ENBORDSB = 'E') and USM_STATUS = 'CC'";
	newExecuteQuery('dummy1','', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
	
	
	qry = "update USERS_MST_GEN set USM_STATUS = USM_PREVSTATUS   where USM_CODE IN (select USM_CODE from #usersmstr# where USM_ENBORDSB = 'E') and USM_STATUS = 'CC'";
	newExecuteQuery('dummy1','', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
	
	qry = "update USERS_MST_GEN set  USM_PREVSTATUS = USM_ENTRYSTATUS   where USM_CODE IN (select USM_CODE from #usersmstr# where USM_ENBORDSB = 'E') and nvl(USM_ENTRYSTATUS , '*') != '*' ";
	newExecuteQuery('dummy1','', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
	
	qry = "update USERS_MST_GEN set USM_ENTRYSTATUS = ''   where USM_CODE IN (select USM_CODE from #usersmstr# where USM_ENBORDSB = 'E') and nvl(USM_ENTRYSTATUS , '*') != '*' ";
	newExecuteQuery('dummy1','', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
	
	
	qry = "select us.usm_code usm_initials, us.usm_code usm_code, us.usm_name usm_name, umg.usm_status usm_status, usm_prevstatus, decode(umg.usm_status , 'I' , 'Imported' , 'C' , 'Cancelled From This Module' , 'CC' , 'Cancelled From CBS') usm_statusdesc, case when umg.usm_status IN  ('I','C','CC') then 1 else 0 end impoupd, case when umg.usm_status IN ('C','CC') then 1 else 0 end canorund,  nvl(umg.usm_entryby,'"+entby+"') usm_entryby, to_char(nvl(umg.usm_entrydate,to_date('"+entdate+"','dd/mm/yyyy')),'dd/mm/yyyy') usm_entrydate from #usersmstr# us full outer join users_mst_gen umg on us.usm_code = umg.usm_code where usm_enbordsb = 'E' or (us.usm_enbordsb = 'D' and umg.usm_status = 'CC') order by 1";
	newExecuteQuery('users_mst_gen','nill', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
	//setPropertyValue("users_mst_gen","database_block","Y");
	//var lastval = gridObject.cells(0,gridObject.getColumnCount()-1).getValue();
	//alert(lastval);
	//alert("!");
}


function extraOnFieldFocus(currentObject)
{
	

}

function extraOnFieldBlur(currentObject)
{

	
	
	
}
function extraDoOnCheck(rowId, cellInd, state)
{
	//alert(rowId+" "+cellInd+" "+state);
	var stat = get_field_value("users_mst_gen","usm_statusdesc",Number(rowId)-1);
	var msg="";
	//var 
	
	//alert(cellInd);
	if(cellInd == 6)
	{
		
		if(state == true)
		{
			if(isBlank(stat))
			{
				usersmstgen_obj.cells(rowId,usersmstgen_obj.getColumnCount()-1).setValue(0);
				set_field_value("users_mst_gen","usm_status","I",Number(rowId)-1);
			}
		}
		if(state == false)
		{
			if(isBlank(stat))
			{
				usersmstgen_obj.cells(rowId,usersmstgen_obj.getColumnCount()-1).setValue(-1);
				set_field_value("users_mst_gen","usm_status","",Number(rowId)-1);
			}
			else if(!isBlank(stat))
			{
				alert("Can't Uncheck The Checkbox , The User Is Already Imported");	
				set_field_value("users_mst_gen","usm_importorupdate",true,Number(rowId)-1);				
			}
			/*else if(!isBlank(stat) && (stat == 'Cancelled From This Module' || stat == 'Cancelled From CBS'))
			{
				
				if(stat == 'Cancelled From This Module')
				msg = "If You Want To Allow Login For This User , Then Uncheck Cancel Checkbox";
				if(stat == 'Cancelled From CBS')
				msg = "You Can't Allow Login For This User , Because This User Is Cancelled From CBS";
				alert(msg);	
				
				set_field_value("users_mst_gen","usm_importorupdate",true,Number(rowId)-1);
			}*/
		}
	}
	if(cellInd == 7)
	{
		if(state == true)
		{
			if(isBlank(stat))
			{
				alert("Can't Check The Checkbox, The User Is Not Imported");	
				set_field_value("users_mst_gen","usm_cancelorundo",false,Number(rowId)-1);			
			}
			else if(!isBlank(stat) && stat == 'Imported')
			{
				//usersmstgen_obj.cells(rowId,usersmstgen_obj.getColumnCount()-1).setValue(-1);
				set_field_value("users_mst_gen","usm_status","C",Number(rowId)-1);
				set_field_value("users_mst_gen","usm_prevstatus","I",Number(rowId)-1);
			}
			else if(!isBlank(stat) && stat == 'Cancelled From This Module')
			{
				//usersmstgen_obj.cells(rowId,usersmstgen_obj.getColumnCount()-1).setValue(-1);
				set_field_value("users_mst_gen","usm_status","C",Number(rowId)-1);
				set_field_value("users_mst_gen","usm_prevstatus","I",Number(rowId)-1);
			}
		}
		if(state == false)
		{
			if(!isBlank(stat) && stat == 'Imported')
			{
				set_field_value("users_mst_gen","usm_status","I",Number(rowId)-1);	
				set_field_value("users_mst_gen","usm_prevstatus","",Number(rowId)-1);	
			}
			else if(!isBlank(stat) && stat == 'Cancelled From This Module')
			{
				set_field_value("users_mst_gen","usm_status","I",Number(rowId)-1);
				set_field_value("users_mst_gen","usm_prevstatus","C",Number(rowId)-1);
			}
			else if(!isBlank(stat) && stat == 'Cancelled From CBS')
			{
				alert("Can Not Uncheck The Checkbox, User Is Cancelled From CBS");
				set_field_value("users_mst_gen","usm_cancelorundo",true,Number(rowId)-1);		
			}
		}
	}
	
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
	return status;
}

function doOnRowSelected(id)
{
	doOnRowSelected_V1(this);
	document.getElementById("Delete_Row").style.display='none';
}

function myKeyListener(ev,sad)
{
	
}

function doOnMyAfterSave()
{ 

}

function save_fun()
{
	setPropertyValue("users_mst_gen","","database_block","Y");
	doOnSave();
}

function afterExecuteQuery(tableName)
{   
	
	var stat = "";
	if(tableName == "users_mst_gen")
	{
		for(var i=0;i<usersmstgen_obj.getRowsNum();i++)
		{
			stat = get_field_value("users_mst_gen", 'usm_status',i);
			if(isBlank(stat))
			{
				usersmstgen_obj.cells(usersmstgen_obj.getRowId(i),usersmstgen_obj.getColumnCount()-1).setValue(-1);
			}
		}
	}
	
}
 
function onTabInt()
{
	//data_tabbar.setOnSelectHandler(tabSelect);
}

function tabSelect(clickTab,exitTab)
{
	return true;
}
