var gdel_row_flg = 0;
/* Duplicate Checking Function*/
/* Parameters - 
1) gridObj->Object Of Grid 
2) colNoStrColumn -> Column Number String Concate With  ~
3) rowValueStr -> Currnet Row Value Concate With ~ */
function duplicateChecking(gridObj,colNoStr,rowValueStr,curRowNo) 
{
	//alert(" IN duplicateChecking");
	
 var rowNo = gridObj.getRowsNum();
 var colNo = gridObj.getColumnCount();
 var rowCount;
 //alert(" colNoStr  "+colNoStr+"  rowValueStr "+rowValueStr+"  curRowNo "+curRowNo+ "   total rows "+ rowNo); 
 colNoStr="~"+colNoStr;
 
 //alert("calll  "+rowNo+"  "+colNo+" "+colNoStr+"  "+gridObj);
 for(var rowCount=0;rowCount<rowNo;rowCount++)
 {

  var valueStr="";
  for(var colCount=0;colCount<colNo;colCount++)
  {
	  //alert("colNo "+colNo+"curRowNo"+curRowNo);
	 var lastVal=gridObj.cells(gridObj.getRowId(rowCount),(colNo-1)).getValue();
//	alert("lastVal "+lastVal);
//alert(colNoStr.indexOf("~"+colCount+"~")+ "  lastVal  "+lastVal+"*****"+lastVal.indexOf("-1")+"--colCount--"+colCount+"--rowCount--"+rowCount+"---colNo--"+colNo);
  if ((colNoStr.indexOf("~"+colCount+"~")!=-1)  && (lastVal.indexOf("-1")==-1))
   {
		var rowid = gridObj.getRowId(rowCount);
		valueStr=valueStr+gridObj.cells(rowid,colCount).getValue()+"~";
	//    alert("colNo "+colNo+"valueStr "+valueStr);
   }
  }
 //alert("END.. valueStr="+valueStr+" rowValueStr   "+rowValueStr +"curRowNo---"+ curRowNo +" rowCount---"+rowCount);

  if(valueStr==rowValueStr && curRowNo != rowCount)
  {
	 //alert(curRowNo+'=='+rowCount);
     showAlert("1507^"," "+(curRowNo+1)+"","",1); 
     return true;
  }
 }
// alert(colNoStr+"*****"+rowValueStr+"*****"+valueStr+"*****"+curRowNo+"*****"+rowCount);
  return false;
}

function getselIdHid(gridObj,selId)
{
	var rr=0;
	var rowcount = getNoOfRows(gridObj);
	var colNo = gridObj.getColumnCount()-1;
	var selInd=gridObj.getRowIndex(selId)

 	for(var i=0;i<=selInd;i++) 
	{
		if(gridObj.cells(gridObj.getRowId(i),colNo).getValue().indexOf('-1')!=-1)	
			continue;  
			rr=rr+1;
	}
return rr;
}

/* GIVES NO OF VISIBLE ROWS IN GRID EXCLUDING HIDDEN*/
function getNoOfRows(gridObj)
{
 var rowCount=0;
var colNo = gridObj.getColumnCount()-1;
 for(var i=0;i<gridObj.getRowsNum();i++) 
		{
			//alert("i--"+i);
			//alert(gridObj.cells(gridObj.getRowId(i),colNo).getValue());
					if(gridObj.cells(gridObj.getRowId(i),colNo).getValue().indexOf('-1')!=-1)
						continue;  
						rowCount=rowCount+1;
			//alert("rowCount---"+rowCount);
		}
		 
return rowCount;
}

/* Add One Blank Row Of Current Grid at end */
function addOneRow(gridObj1,str,frm)   //grid Object, string of values  Format ['','',false]
{
	//alert("addOneRow 1");
	var rowCount=0;
	rowCount =gridObj1.getRowsNum();
	var j=1;
	//To change Row Ids of All rows Start with 1
	for(var i=0;i<gridObj1.getRowsNum();i++)
		{
			gridObj1.changeRowId(gridObj1.getRowId(i),j);
			j++;
		}
	gridObj1.addRow(rowCount+1,str,rowCount);
	//alert("addOneRow 2");
	var cell_index=0;
	while(cell_index<=gridObj1.getColumnCount())
	{ 
		if(gridObj1.getColType(cell_index)=="ed" || gridObj1.getColType(cell_index)=="coro" || gridObj1.getColType(cell_index)=="co" || gridObj1.getColType(cell_index)=="ro" || gridObj1.getColWidth(cell_index)!=0)
	     break;
		cell_index++;
	}
	//gridObj1.selectRow(rowCount,false);
	gridObj1.selectRow(rowCount,true);
	if(frm!='I')
	{	//alert(2);
//		gridObj1.selectRow(rowCount,true);
		gridObj1.selectCell(rowCount,cell_index,false,false,true);
	}
	var colNo = gridObj1.getColumnCount()-1;
	gridObj1.cells(gridObj1.getSelectedId(),colNo).setValue(0);
	if(str=="")
	{
		var colCnt=gridObj1.getColumnCount()-1;
	    var tableName=gridObj1.getHeaderCol(colCnt);
		setInitialValueStr(tableName);
	}
	//alert("addOneRow 3");
}

/* Go To Last Non Blank Row Of Current Grid*/
function goToFirstRow(gridObj)
{
	gridObj.selectRow(0,true);
}

function goToLastRow(gridObj)
{
	var rowCount =gridObj.getRowsNum();
	gridObj.selectRow(rowCount-1,true);
}

/* Go To Previous Row Of Current Grid*/
function goToPreviousRow(gridObj)
{
	var selectedrowid=gridObj.getSelectedId();
	var selectedrowidx=gridObj.getRowIndex(selectedrowid);
	if (selectedrowidx==0)
	{
		showAlert("4001^","","",1);
		gridObj.selectRow(selectedrowidx,true);
	}
	else
	{
		gridObj.selectRow(selectedrowidx-1,true);
	}
}

/* Go To Next Row Of Current Grid*/
function goToNextRow(gridObj)
{
	var selectedrowid=gridObj.getSelectedId();
	var selectedrowidx=gridObj.getRowIndex(selectedrowid);
	//alert(selectedrowid+"---"+selectedrowidx);
	if(gridObj.getRowsNum() == selectedrowidx+1 )
	{
		showAlert("4002^","","",1);
	}
	else
	{		
		gridObj.selectRow(selectedrowidx+1,true);
	}
}

/*To Insert a blank row before the selected row*/
function insertBeforeRow(gridobj,str) //grid Object, string of values  Format ['','',false]
{
	//TO check Whether user has selected any row in grid 
//	alert(123);
	if(gridobj.getSelectedId()==null)
	{
		showAlert("4000^","","",1);
		return false;
	}
	//To change Row Ids of All rows Start with 1
	if(showAlert("3501^","","",2)) //Confirm Message to User  For Insertion
	{
			var j=1;
			//To get the selected row Id
			var selrowid=gridobj.getSelectedId();
			//To count the number of rows in the grid
			var countrow=gridobj.getRowsNum();
			//To add a new blank row just before the selected one
			gridobj.addRow(selrowid,str,selrowid-1);
			//To change Row Ids of All rows Start with 1
/*			var j=1;
			for(var i=0;i<gridobj.getRowsNum();i++)
			{
				gridobj.changeRowId(gridobj.getRowId(i),j);
				j++;
			}*/
			var colNo = gridobj.getColumnCount()-1;
			gridobj.cells(selrowid,colNo).setValue(0);
			var row_index=gridobj.getRowIndex(selrowid);
			var cell_index=0;
			while(1)
			{ 
				if(gridobj.getColType(cell_index)=="ed" || gridobj.getColType(cell_index)=="co")
					 break;
				cell_index++;
			}
//			gridobj.selectRow(row_index,false);
//			alert("row_index: "+row_index+"cell_index: "+cell_index);
//gridObj.editor=null;
			gridobj.selectCell(row_index,cell_index,false,false,true);
			//copyFromValueAtAddRow(gridobj);
			return false;
	}
	else
	{
		return false;
	}
}

/* Hide Current Row Of Current Grid for delete button*/
function deleteRow(gridObj)
{
	//TO check Wheather user has selected any row in grid
	var selrowid=gridObj.getSelectedId();
//	var selCellIndex=gridObj.getCellIndex();
//alert("---selected id----"+gridObj.getSelectedId());    	
	if(gridObj.getSelectedId()==null)
	{
		showAlert("4000^","","",1);
		return false;
	}
//	gridObj.editor=null;
    var lastColNo=gridObj.getColumnCount()-1;
    var lastCellVal=gridObj.cells(selrowid,lastColNo).getValue();
	if(lastCellVal!=0)
	{
		showAlert("33^","","",1);
	}
	
	if(true)  //Confirm Message to User  For Deletion //really want to delete row
	{

		var colNo = gridObj.getColumnCount()-1;
		var rowId =gridObj.getSelectedId();
		//alert(" rowId="+rowId+"--------------"+gridObj.getHeaderCol(colNo));
		var rowIndex =gridObj.getRowIndex(rowId);
		var curVal=gridObj.cells(rowId,colNo).getValue();
		//alert(" curVal--"+curVal);
		if(curVal==0)
		{
			gridObj.editor=null;
			try
			{
				gridObj.deleteSelectedItem();	
			}catch(e){}
		}
		else
		{
			
			var vstr = gridObj.cells(rowId,colNo).getValue() + ",-1";
		//	var vstr = -1;
		//	alert(" vstr--"+vstr);
			gridObj.cells(rowId,colNo).setValue(vstr);
			gridObj.selectRow(rowIndex,false);
			gridObj.setRowHidden(rowId,true);
		}
//		document.getElementById("Delete_Row").focus();
//		gdel_row_flg = 0;
//		return true;
	}
	else
	{
		gdel_row_flg = 1;
//		return false;
	}
		
}
/* Delete Current Row Of Current Grid*/
/*To Delete the selected row*/
function deleteOneRow(gridobj)
{
    	//TO check Wheather user has selected any row in grid
	if(gridobj.getSelectedId()==null)
	{
		showAlert("4000^","","",1);
		return false;
	}
	//To get the number of rows in grid
	var countrow=gridobj.getRowsNum();
	var delselrowid=gridobj.getSelectedId();
	var delselrowindex=gridobj.getRowIndex(delselrowid);
	if(showAlert("3502^","","",2))  //Confirm Message to User  For Deletion
	{
			//Delete selected row
			try
			{
				gridobj.deleteSelectedItem();
			}catch(e){}
			
			//To change Row Ids of remaining rows Start with 1
			var j=1;
			for(var i=0;i<gridobj.getRowsNum();i++)
			{
				gridobj.changeRowId(gridobj.getRowId(i),j);
				j++;
			}
			return true;
	}
	else
	{
			var cell_index=0;
			while(1)
			{ 
				if(gridobj.getColType(cell_index)=="ed" || gridobj.getColType(cell_index)=="co")
					 break;
				cell_index++;
			}
//			var rowCount=gridobj.getRowsNum();
			var rowCount=gridobj.getSelectedRowId();
			gridObj.selectRow(rowCount,true);
			gridObj.selectCell(rowCount,cell_index,false,false,true);
//		gridobj.selectCell(gridobj.getRowIndex(delselrowid),cell_index,false,false,true);
		return false;
	}
}
/* Clear all Grids*/
function clearGrids(obj)
{	
	var i;
	alert("in clear obj = "+obj+" length = "+obj.length)
	for(i=0;i<obj.length;i++)
	{
		obj[i].clearAll(false);
		var j=1;
		//for(j=0;j<50;j++)
		{
			obj[i].addRow(++j," ",j-1);
			
	  }
	}
}