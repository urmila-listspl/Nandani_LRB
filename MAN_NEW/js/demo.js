var tableObject='';
var pkFields='';
var lastKeyFields='';
var rowNoStr='X';
var mainSelectQuery='';
function extraOnProgramLoad()
{
	tableObject=getGridObject('demomst');
	pkFields=getPropertyValue(bean[1],'','primary_key_fields');
	var pkFieldsStr=pkFields.split(',');
	lastKeyFields=pkFieldsStr[pkFieldsStr.length-1];
	mainSelectQuery="select code,name from demomst";
	generateSaveText();
}
function extraOnFieldFocus(currentObject)
{
}
function extraOnFieldBlur(currentObject)
{
	var curObjValue=currentObject.value;
	if(currentObject.type=='checkbox')
		{
		if(currentObject.checked)
			{
				curObjValue='Y'
			}
			else
			{
				curObjValue='N'
			}
		}
	var columnName=(currentObject.id).replace('mst','');
	var selRowId=tableObject.getSelectedId();
	var valStr=tableObject.cells(selRowId,getColumnNo(tableObject,columnName)).getValue();
	var nocol = tableObject.getColumnCount()-1;
	var valueStr=tableObject.cells(selRowId,nocol).getValue();
	if(valueStr!=0 && valueStr.indexOf('-1') && valStr!=curObjValue)
	{
		if(valueStr.indexOf('~U~')==-1)
		{
			valueStr=valueStr+'~U~';
			if(rowNoStr=='X')
			{
				rowNoStr=selRowId;
				}
				else
				{
				rowNoStr=rowNoStr+','+selRowId;
				}
			tableObject.cells(selRowId,nocol).setValue(valueStr);
		}
	}
	tableObject.cells(selRowId,getColumnNo(tableObject,columnName)).setValue(curObjValue);
	if(columnName==lastKeyFields)
	{
		var rowno=dupChecking();
		if(rowno!=0)
		{
			validFlag=1;
			validFieldFlag=1;
			showAlert('1507^',' '+rowno,'',1);
			return false;
		}
		else
		{
			fetchMasterData()
		}
	}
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
if(clickTab=='dataForm')
{
	var rowId=tableObject.getSelectedId();
	if(isBlank(rowId))
	{
		showAlert('3505^','','',1);
		return false;
	}
	else
	{
		var noOfColumn=tableObject.getColumnCount()-2;
		var pkFields=",code,";
		for(var i=0;i<noOfColumn;i++)
		{
			var valueStr=tableObject.cells(rowId,i).getValue();
			var columnName="mst"+getColumnNm(tableObject,i);
			if(document.getElementById(columnName).type=='checkbox')
			{
			if(valueStr=='Y')
			{
				valueStr=true;
			}
			else
			{
				valueStr=false;
			}
			}
			document.getElementById(columnName).value=valueStr;
			var dtlColumnName=','+columnName.replace('mst','')+',';
			if(pkFields.indexOf(dtlColumnName)!=-1)
			{
				var lastColNo=tableObject.getColumnCount()-1;
				var lastCellVal=tableObject.cells(tableObject.getSelectedId(),lastColNo).getValue();
				if(lastCellVal==0)
				{
				document.getElementById(columnName).disabled=false;
				}
				else
				{
				document.getElementById(columnName).disabled=true;
				}
			}//end if pkFields
		}//end for loop
	}//end else tabclick
	}//end tabclick if
		return true;
}//end function tabSelect
function addRow()
{
	addRowInGrid('demomst');
	data_tabbar.setTabActive('dataForm');
	if(rowNoStr=='X')
	{
		rowNoStr=tableObject.getSelectedId();
	}
	else
	{
		rowNoStr=rowNoStr+','+tableObject.getSelectedId();
	}
}
function fetchFilterData()
{
	pkFields=getPropertyValue(bean[1],'','primary_key_fields');
	var pkFieldsStr=pkFields.split(',');
	lastKeyFields=pkFieldsStr[pkFieldsStr.length-1];
	selectQuery=mainSelectQuery;
	var whereCondition=" where 'x'='x' ";
	var totalColumn=tableObject.getColumnCount()-2;
	var filterFlag=0;
	for(var columnNo=0;columnNo<totalColumn;columnNo++)
	{
		var fieldName=getColumnNm(tableObject,columnNo).toLowerCase();
		var datatype=getPropertyValue('demomst',fieldName,"datatype").toLowerCase();
		var columnName=getPropertyValue('demomst',fieldName,"column_nm").toLowerCase();
		var fieldValue=tableObject.getFilterElement(columnNo).value;
		if(fieldValue!='')
		{
			fieldValue=create_valid_str(datatype,fieldValue);
			whereCondition=whereCondition+" and lower("+columnName+") like lower("+fieldValue+")||'%'";
		filterFlag=1;
		}
	}
	if(filterFlag==1)
	{
		selectQuery=selectQuery+whereCondition+" order by "+"code";
	}
	else
	{
		selectQuery=selectQuery+" order by "+"code";
	}
	newExecuteQuery('demomst',"nill","jsplib/exeLoadData.jsp","n",moduleName,'detail',selectQuery);
}
function dupChecking()
{
	var curRowNo=tableObject.getSelectedId();
	var noOfRow= tableObject.getRowsNum();
	var noOfCol = tableObject.getColumnCount();
	var mstValueStr='~';
	var pkFieldsStr=pkFields.split(',');
	for(var cnt=0;cnt<pkFieldsStr.length;cnt++)
	{
		var val=tableObject.cells(curRowNo,getColumnNo(tableObject,pkFieldsStr[cnt])).getValue();
		mstValueStr=mstValueStr+val+'~';
	}
	for(var rowCount=0;rowCount<noOfRow;rowCount++)
	{
		var valueStr='~';
		for(var cnt=0;cnt<pkFieldsStr.length;cnt++)
		{
			var val=tableObject.cells(tableObject.getRowId(rowCount),getColumnNo(tableObject,pkFieldsStr[cnt])).getValue();
			valueStr=valueStr+val+'~';
		}
		var lastVal=tableObject.cells(tableObject.getRowId(rowCount),(noOfCol-1)).getValue();
		if (lastVal.indexOf('-1')==-1 && tableObject.getRowIndex(curRowNo)!=rowCount && mstValueStr==valueStr)
		{
			rowCount++;
			return rowCount;
		}
	}
	return 0;
}
function fetchMasterData()
{
	var curRowNo=tableObject.getSelectedId();
	var noOfRow= tableObject.getRowsNum();
	var noOfCol = tableObject.getColumnCount();
	var mstValueStr='~';
	var pkFieldsStr=pkFields.split(',');
	var rowId='';
	{
		var selectQuery=mainSelectQuery;
		var whereCond=" where 'x' ='x' ";
		var pkFieldsArray=pkFields.split(',');
		for(var pkFieldCnt=0;pkFieldCnt<pkFieldsArray.length;pkFieldCnt++)
		{
		whereCond=whereCond+' and '+pkFieldsArray[pkFieldCnt]+'=%'+pkFieldsArray[pkFieldCnt];
		}
		selectQuery=selectQuery+whereCond;
		newExecuteQuery('test','test','jsplib/exeLoadData.jsp','n',moduleName,'master',selectQuery);
		if(getResultData!='')
		{
				getResultData=getResultData.replace(/~/g,',');
				noOfRow=tableObject.getRowsNum();
				rowId=tableObject.getRowId(noOfRow);
				var lastColNo=tableObject.getColumnCount()-1;
				tableObject.cells(noOfRow,lastColNo).setValue(rowId+'~U~')
				var fieldValueArray=getResultData.split(',');
				var fieldCount=0;
				while(bean[0+'*'+fieldCount])
				{
					var columnName=bean[0+'*'+fieldCount];
					var columnValue=fieldValueArray[fieldCount];
					setValueStr(columnName,columnValue);
					tableObject.cells(noOfRow,fieldCount).setValue(columnValue);
					fieldCount++;
				}
			}
		}
}
function getValueStr(columnName)
{
var columnId=document.getElementById(columnName);
var columnType=(columnId.type).toLowerCase();
var columnValue='';
if(columnType=='checkbox')
{
	if(columnValue.toUpperCase()=='Y')
	{
		columnId.checked=true;
	}
	else
	{
		columnId.checked=false;
	}
	columnValue=columnId.checked;
	}
else
{
columnValue=columnId.value;
}
return columnValue;
}
function setValueStr(columnName,columnValue)
{
var columnId=document.getElementById(columnName);
var columnType=(columnId.type).toLowerCase();
if(columnType=='checkbox')
{
	if(columnValue.toUpperCase()=='Y')
	{
		columnId.checked=true;
	}
	else
	{
		columnId.checked=false;
	}
	}
	else
{
	columnId.value=columnValue;
}
return true;
}