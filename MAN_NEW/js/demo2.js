
function extraOnProgramLoad()
{
	
}
function extraOnFieldFocus(currentObject)
{
}
function extraOnFieldBlur(currentObject)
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

	  var status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval);
	  return status;
}
function afterExecuteQuery(tableName)
{	

}
function doOnRowSelected(id)
{
  	doOnRowSelected_V1(this);
}

function myKeyListener(ev,sad)
{
  return;
}

function save_fun()
{
		doOnSave();
}

function doOnMyAfterSave()
{
}

function addRow()
{
	//alert('before add row');
	addRowInGrid('demotlr');
	//gridObj=getGridObject('demotlr');
	//alert('Added row');
	//var rows=gridObj.getSelectedId();
	//gridObj.cells(rows,getColumnNo(gridObj,'DT_ID')).setValue(rows);
}

function doOnExtraCellFocus(gridObj,rowId,cellInd,colnm,cellval)
{
}
 
function onTabInt()
{
//	data_tabbar.setOnSelectHandler(tabSelect);
}
function tabSelect(clickTab,exitTab)
{
		return true;
}

