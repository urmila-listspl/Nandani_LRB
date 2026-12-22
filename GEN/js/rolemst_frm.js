function extraOnProgramLoad()
{
	setPropertyValue("rolemst_gen","rom_name","datatype","varchar");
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

  	doOnRowSelected_V1(this);
}

function myKeyListener(ev,key)
{
  return ;
}

function save_fun()
{
 // updateAuthStr="update rolemst_gen set rom_entrystatus='P' where rom_code='"+document.getElementById("rom_code").value+"'";
  doOnSave();  
}

function afterExecuteQuery(tableName)
{
}