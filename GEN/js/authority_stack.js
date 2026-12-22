function extraOnProgramLoad()
{
	var selectQuery="select aus_progcode, aus_trandate, aus_pkval1, aus_pkval2, aus_pkval3,aus_pkval4,aus_pkval5,";
	selectQuery=selectQuery+"aus_entby,aus_entdt,aus_status,aus_authby,aus_authdt,aus_comcd from authstack ";
 	selectQuery=selectQuery+"where nvl(aus_status,'P')='P'";
	newExecuteQuery("authstack","nill","jsplib/exeLoadData.jsp","n","GEN",'detail',selectQuery);
}

function extraOnFieldFocus(curObj)
{
}

function extraOnFieldBlur(curObj)
{  	
}
function extraDoOnCheck(rowId, cellInd, state)
{
	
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
	var aus_progname=getValueFromField("authstack","aus_progname");
	document.getElementById('aus_progname').value=aus_progname;
  	doOnRowSelected_V1(this);
}
function myKeyListener(ev,key)
{
  return ;
}
function save_fun()
{
	
	doOnSave();  
}

function afterExecuteQuery(tableName)
{
}
function extraDoOnRowDbClick(rId,cInd)
{
	onClickAuthStack();
}