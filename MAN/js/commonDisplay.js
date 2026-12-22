
function extraOnProgramLoad()
{
	
}
function extraOnFieldFocus(currentObject)
{
}
function extraOnFieldBlur(currentObject)
{
	
}
function preValidation(gridobj,rowno,colno,colnm,colval)
{
	var status=doOnPreValidation(gridobj,rowno,colno,colnm,colval); 
	return status; 
}
function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
{
	var status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval); 
	document.getElementById("mst"+colnm).value=colval;
	return status; 
}
function doOnRowSelected(id)
{
	doOnRowSelected_V1(this);
}
function myKeyListener(ev,key)
{
	return '';
}
function save_fun()
{
	data_tabbar.setTabActive('dataForm')
	saveData(tableObject,rowNoStr);
}
function afterExecuteQuery(tableName)
{
}
function onTabInt()
{
	data_tabbar.attachEvent("onSelect",tabSelect);
}
function tabSelect(clickTab,exitTab)
{

}//end function tabSelect
function addRow()
{
	
}

