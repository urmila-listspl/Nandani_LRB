//get data for initialization og grid
var header = "";
var width = "";
var align = "";
var title = "";
var types = "";
var col_sort = "";
var mygrid ="";
var xmlFileName= "";
var attachsearch = "";
var tranno = 0;

function validateFunction(dtype , colvalue)
{
	var len=0;
	var charv='';
	var count=0;
	if(dtype == 'N')
	{
		len = colvalue.length;
		for(var i =0;i<len;i++)
		{
			charv = colvalue.charAt(i);
			if(!(charv >=0 && charv <= 9))
			{
				count++;
			}
		}
		if(count != 0)
			return false;		
	}
	/*if(dtype == 'C')
	{
		len = colvalue.length;
		for(var i=0;i<len;i++)
		{
			charv = colvalue.charAt(i);
			alert(charv+" "+count);
			if(!(charv >= 48 && charv <=57))
			{
				count++;
			}
			else
			if(!(charv >= 65 && charv <= 90))
			{
				count++;
			}
			   
			
			if(count != 0)
				return false;
		}
		
	}*/
	
}

function codefield(val)
{
	var str="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_";
	var chrcd = 0,flg=0;
	for(var i=0;i<val.length;i++)
	{
		chrcd = val.charAt(i);
		//alert(chrcd+" "+str.indexOf(chrcd));
		if(str.indexOf(chrcd) == -1)
		{
			flg =1; 
			break;
		}
	}
	
	if(flg == 1)
		return true;

return false;
	
}


function forDataType(dtype, colvalue)
{
	//alert(dtype+" "+colvalue);
	var len=0;
	var charv;
	var count=0;
	if(dtype == 'N')
	{
		//alert("In Number");
		len = colvalue.length;
		for(var i =0;i<len;i++)
		{
			charv = colvalue.charAt(i);
			if(!(charv >=0 && charv <= 9))
			{
				count++;
			}
		}
		
		if(count != 0)
		{
			return false;	
		}
		
	}
	/*
	if(dtype == 'C')
	{
		//alert("In CHAR");
		len = colvalue.length;
		for(var i=0;i<len;i++)
		{
			charv = colvalue.charCodeAt(i);
			//alert(charv);
			if((charv >= 65 && charv <= 90) || (charv >= 97 && charv <= 122))
			{
				//alert(1);
			}
			else
			{
				count++;	
			}
			if(count != 0)
				return false;
		}
	}
	*/
}


//function to call and load the data of generated query
function loadGrid(ret_val,qry_id,table_code)
{
	header = "";
	width = "";
	align = "";
	title = "";
	types = "";
	col_sort = "";
	mygrid ="";
	attachsearch = "";
	var val_split = ret_val.split("~");
	if(val_split[2] == 'N')
	{
	}
	if(val_split[2] == 'Y')
	{
		tranno = val_split[1];
		var qry_show="select cast(MESSAGE as varchar2(4000)) as col from QUERY_STATUS where NUMID = "+val_split[1];
		newExecuteQuery("qry_show","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_show);
		var final_query = getResultData;
		var qry_gridinit = "select DRQM_CEALIASCODE, DRQM_ALIGN, DRQM_WIDTH from DEFREPQRYMAPTLR where DRQM_DEFID = '"+qry_id+"' and DRQM_SELECT = 'Y' order by DRQM_DISPSEQ";
		newExecuteQuery("qry_gridinit","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_gridinit);
		var rows = getResultRowData.split("#");
		for(var i=1;i<rows.length-1;i++)
		{
			var row_col = rows[i].split("~");
			var extra_colcond = "select ADD_AGGRFIELD('"+qry_id+"','"+row_col[0]+"') from dual";
			newExecuteQuery("add_aggrfield","","jsplib/exeLoadData.jsp","n","MAN",'master',extra_colcond);
			if(getResultData == 'Y')
			{
				header = header + "AGGR Summary" + ",";
				align = align + "right" + ",";
				width = width + "100" + ",";
				types = types + "ro" + ",";
				col_sort = col_sort + "str" + ",";	
			}
			
			var getcol_title = "select get_tablecolumntitle('"+row_col[0]+"','"+table_code+"','"+qry_id+"') from dual";
			newExecuteQuery("getcol_title","","jsplib/exeLoadData.jsp","n","MAN",'master',getcol_title);
			var col_title = getResultData.split(".");
			title = title + "," + col_title;
			var col_align = row_col[1];
			var col_width = row_col[2];
			if(col_align == "")
			{
				col_align = "left";
			}
			else
			{
				if(col_align == "C")
				{
					col_align = "center";
				}
				if(col_align == 'L')
				{
					col_align = "left";
				}
				if(col_align == 'R')
				{
					col_align = "right";
				}
			}
			
			if(col_width == "")
			{
				col_width = "150";	
			}
			if(i == rows.length-2)
			{
				if(col_title.length == 1)
					header = header + col_title;
				else
					header = header + col_title[1];
				
				align = align + col_align;
				width = width + col_width;
				types = types + "ro";
				col_sort = col_sort + "str";
				attachsearch = attachsearch+ "#text_filter";
			}
			else
			{
				if(col_title.length == 1)
					header = header + col_title + ",";
				else
					header = header + col_title[1] + ",";
					
				align = align + col_align + ",";
				width = width + col_width + ",";
				types = types + "ro" + ",";
				col_sort = col_sort + "str" + ",";
				attachsearch = attachsearch + "#text_filter" + ",";
			}
			
		}
		mygrid = "";
		mygrid = new dhtmlXGridObject('cour');
		mygrid.setHeader(header+",test1,test1"); 
		mygrid.attachHeader(attachsearch+",#text_filter,#text_filter");
		mygrid.setInitWidths(width+",0,0");          //the widths of columns  
		mygrid.setColAlign(align+",left,left");       //the alignment of columns   
		mygrid.setColTypes(types+",ro,ro");                //the types of columns  
		mygrid.setColSorting(col_sort+",str,str");
		mygrid.init();      //finishes initialization and renders the grid on the page 
		newExecuteQuery("cour",'nill',"jsplib/exeLoadData.jsp","n","MAN",'detail',final_query);
		mygrid.enableDistributedParsing(true);
		mygrid.enablePreRendering(50); 
		mygrid.enablePaging(true, 10, 4, "pagingArea");
		mygrid.setPagingSkin("toolbar", "dhx_skyblue");
		mygrid.enableSmartRendering(true,10);
		if(getResultData=='')
		{
			alert("No Data For This Query");
		}
		else
		{
			mygrid.loadXML('../../config/tempxml/'+getResultData);//load data
			document.getElementById("Run_Report_Excel").style.display = '';
		}
	}
}


function exportData()
{
	
		//gridObject.toExcel('http://dhtmlxgrid.appspot.com/export/excel', 'color');
		//getGridObject('cour').clearAll();
		
		var baseurl=document.URL;
		var runReportFile = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
		runReportFile = runReportFile+"/jsplib/reportInExcel.jsp";
		//alert(runReportFile);
		
		
		
		
		var colCnt=mygrid.getColumnCount()-2;
		var tableName=mygrid.getHeaderCol(colCnt);
		var gridNo=getGridNo(tableName);
		var xmlFileName=mygrid.cells(1,colCnt).getValue();
		var lastindexno=xmlFileName.lastIndexOf('/')+1;
		xmlFileName=xmlFileName.substring(lastindexno);
		/*var columnTitleStr="X";
		var columnName=",";
		var columnWidth="";
		
		for(var colno=0;colno<colCnt;colno++)
		{
			if(gridObject.getColWidth(colno)!=0)
			{
				var columnTitle=gridObject.getColumnLabel(colno);
				columnTitle=columnTitle.replace("*","");
				columnTitle=columnTitle.replace("[F9]","");
				if(columnTitleStr=="X")
				{
					columnTitleStr=columnTitle
					columnWidth=gridObject.getColWidth(colno);
					alignStr=getPropertyValue(tableName,columnList[colno],"datatype");
				}
				else
				{
					columnTitleStr=columnTitleStr+","+columnTitle;
					columnWidth=columnWidth+","+gridObject.getColWidth(colno);
					alignStr=alignStr+","+getPropertyValue(tableName,columnList[colno],"datatype");
				}
			}
		}*/
		//alignStr=alignStr.replace(/number,/g,"right,");
		var entby = document.getElementById('entryby').value;
		var entdt = document.getElementById('entrydate').value;
		//console.log(tranno+'...'+entby+'..'+entdt);
		var columnSubTitleStr = "";
		title = title.substring(1,title.length);
		var parameterString="?xmlFileName="+xmlFileName+"&columnTitle="+title+"&columnWidth="+width+"&alignStr="+align+"&columnSubTitle="+columnSubTitleStr;
		parameterString=parameterString+"&frm_name="+document.getElementById("frm_name").value+"&paraValueList=Report Id~"+tranno+"~Entry By~'"+entby+"'~Entry Date~'"+entdt+"' ";
		runReportFile=runReportFile+parameterString;
		callAjax(runReportFile);
}





