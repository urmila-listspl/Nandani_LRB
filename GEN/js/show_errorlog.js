var errorlog="";
function extraOnProgramLoad()
{
	errorlogObj=getGridObject("errorlog");
	document.getElementById("Save").style.display="none";
}

function extraOnFieldFocus(currentObject)
{
}

function extraOnFieldBlur(currentObject)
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
  var status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval);

  return status;
}

function doOnRowSelected(id)
{
   doOnRowSelected_V1(this);
}
function extraDoOnCheck(rowId, cellInd, state)
{
	if(!state)
	{
		if(document.getElementById("solve_select").checked)
		{
			document.getElementById("solve_select").checked=false;
		}
	}
}
function myKeyListener(ev,sad)
{
  return;
}

function save_fun()
{
 doOnSave();
}

function afterExecuteQuery(tableName)
{
}

function doOnselect(cuttentObject)
{
	for(var i=0;i<errorlogObj.getRowsNum();i++)
	{
		errorlogObj.cells(errorlogObj.getRowId(i),getColumnNo(errorlogObj,"erl_solve")).setValue(cuttentObject.checked);
	}
}
function clearErrorLogFun()
{
	var entryNoStr="";
	clearFilter(errorlogObj);
	if(showAlert("3502^","","",2))
	{
		for(var i=0;i<errorlogObj.getRowsNum();i++)
		{
			var erl_solve=errorlogObj.cells(errorlogObj.getRowId(i),getColumnNo(errorlogObj,"erl_solve")).getValue();
			if(erl_solve==1)
			{
				var erl_entryno=errorlogObj.cells(errorlogObj.getRowId(i),getColumnNo(errorlogObj,"erl_entryno")).getValue();
				if(entryNoStr=="")
				{
					entryNoStr=erl_entryno;
				}
				else
				{
					entryNoStr=entryNoStr+","+erl_entryno;
				}
			}
		}
		if(entryNoStr!="")
		{
			var deleteQry="delete from errorlog where erl_entryno in("+entryNoStr+")";
			//alert(deleteQry);
			newExecuteQuery("errorlog","errorlog","jsplib/exeLoadData.jsp","n",moduleName,'detail',deleteQry);
			if(getResultData!="")
			{
				alert("Log Clear");
			}
		}
		location.replace(documentUrl);
	}
}

function clearFilter(gridObject)
{
	var totalColumn=gridObject.getColumnCount()-2;
	for(var columnNo=0;columnNo<totalColumn;columnNo++)
	{
		gridObject.getFilterElement(columnNo).value="";
	}
	gridObject.filterByAll();
	return true;
}