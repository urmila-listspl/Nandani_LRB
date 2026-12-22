var tableCnt;
var expFlag;
var objArray[];
var bean[];
var grid_bean[];
/* Copy value from at the time of save*/
/*function copyValueFromSave(bean,grid_bean,objArray)
{
	for(var noOfObjects=0;noOfObjects<objArray.length;noOfObjects++)
		{
		 tableCnt=noOfObjects;
		 expFlag=0;
		try
			{
			var getColumncount=(objArray[noOfObjects]).getRowcount();
			}
		catch(e)
			{
			expFlag=1;
			}
		if (expFlag==1)
			{
				copyMasterValues();
			}
		else
			{
				copyDetailValues();
			}

		}
}*/

/* Copy value from form's object to form's object at the time of save */
/*function copyMasterValues()
{
	while(true)
	{
		try
		{
			if (bean[tableCnt+""+columnCnt+""+"15"]!="`")
			{
				var getValue=objArray[tableCnt].getElementById(bean[tableCnt+""+columnCnt+""+"15"]).value;
				objArray[tableCnt].geElementById(bean[tableCnt+""+columnCnt]).value=getValue;
			}
		}
		catch(e)
		{
			break;
		}
	}
}
*/
/* Copy value from form's object to grid's object at the time of save */
/*function copyDetailValues()
{
	var cellInd=0;
	for(var rowNo=0;rowNo<objArray[tableCnt].getRowsNum();rowNo++)
	{
		for(var colNo=0;colNo<objArray[tableCnt].getColumnCount();colNo++)
		{
			 var colId=grid_bean[colNo+""+colNo];
			 if (bean[tableCnt+""+columnCnt+""+"15"]!="`")
			{
				 var getValue=document.getElementById(bean[tableCnt+""+colNo+""+"15"]).value;
				 var rowId=objArray[tableCnt].getRowId(rowNo);
				 objArray[tableCnt].cells(rowId,cellInd).setValue(getValue)
			}
		 cellInd=cellInd+1;
		}
	}
}
*/
/* Copy value from form's object to grid's object at the time or add row*/
function copyFromValueAtAddRow(gridObj)
{
alert('gridObj - '+gridObj);
	var rowId=gridObj.getRowsNum();
	var rowIndex = gridObj.getRowIndex(rowId);
	var tableNo=0;
	while(true)
	{
		if (bean[tableNo]==gridObj.getHeaderCol(gridObj.getColumnCount ()-2))
		{
			break;
		}
		tableNo=tableNo+1;
	}
	for(var colNo=0;colNo<(gridObj.getColumnCount())-1;colNo++)
	{
		try
		{
			var getValue=document.getElementById(bean[""+tableNo+"*"+colNo+"*"+"21"]).value;
			gridObj.cells(rowId,colNo).setValue(getValue);
		}
		catch(e){}
	}
}
/* Copy value from grid's object to grid's object at the time or add row*/
/*function copyFromValueAddRow(frmGridObj,toGridObj)
{
	var frmGridNo=0;
	var toGridNo=0;
	var tableNo=0;
	var rowId = toGridObj.getSelectedRowId();
	var rowindex = toGridObj.getRowIndex(rowId);
	while(true)
	{
		if (bean[tableNo]==toGridObj.id)
		{
			break;
		}
		tableNo=tableNo+1;
	}
	while(true)
	{
		if (grid_bean[frmGridNo]==frmGridNo.id)
		{
			break;
		}
		frmGridNo=frmGridNo+1;
	}
	for(var colNo=0;colNo<toGridObj.getColumnCount();colNo++)
	{
//		 var colId=grid_bean[toGridNo+""+colNo];
		 if (bean[tableNo+""+colNo+""+"15"]!="`")
		{
			colId=bean[tableCnt+""+colNo+""+"15"];
			var frmColNo=0;
			for(;frmColNo<frmGridObj.getColumnCount();frmColNo++)
			{
				 if (grid_bean[frmGridNo+""+frmColNo]==colId)
				 {
					var getCellValue=frmGridObj.cells(getRowId(0),colNo)).getValue();
					var toCellInd=(rowindex*colNo)+colNo;
					toGridObj.cells(rowId,toCellInd).setValue(getCellValue);
					break;
				}
			}
		}
	}
}

*/