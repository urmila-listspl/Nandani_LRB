var tableObject='';
var sumStr='';
var countStr='';
var avgStr='';
var alignStr=['text-align:left','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;','text-align:right;']
function extraOnProgramLoad()
{
	var status=befProgLoadExtra();
	if(status)
	{
		tableObject=getGridObject('query_table');
		sumStr='Total:,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan';
		countStr='Count:,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan';
		avgStr='Average:,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan,#cspan';
		document.getElementById('Run_Report_Excel').style.display='';
		status=aftProgLoadExtra();
	}
}
function extraOnFieldFocus(currentObject)
{
	var status=befFieldFocusExtra(currentObject);
	if(status)
	{
		status=aftFieldFocusExtra(currentObject);
	}
}
function extraOnFieldBlur(currentObject)
{
	var status=befFieldBlurExtra(currentObject);
	if(status)
	{
		status=aftFieldBlurExtra(currentObject);
	}
}
function preValidation(gridobj,rowno,colno,colnm,colval)
{
	var status=befPreValidationExtra(gridobj,rowno,colno,colnm,colval);
	if(status)
	{
		status=doOnPreValidation(gridobj,rowno,colno,colnm,colval); 
	}
	return status; 
}
function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
{
	var status=befCellValidationExtra(gridobj,rowno,colno,colnm,colval);
	if(status)
	{
	  status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval);
			status=aftCellValidationExtra(gridobj,rowno,colno,colnm,colval);
			}
	return status; 
}
function doOnRowSelected(id)
{
	var status=befRowSelectedExtra(id);
	if(status)
	{
		doOnRowSelected_V1(this);
		addRowId(id);
		status=aftRowSelectedExtra(id);
	}
}
function myKeyListener(ev,key)
{
	return '';
}
function save_fun()
{
}
function afterExecuteQuery(tableName)
{
}
function onTabInt()
{
}
function tabSelect(clickTab,exitTab)
{
		return true;
}//end function tabSelect
function fetchData()
{
	var baseurl=document.URL;
	var p=baseurl.indexOf(projectName+'/');
	p=baseurl.indexOf('/',p+1);
	baseurl=baseurl.substring(0,p+1);
	var paraString='?queryCode='+document.getElementById('queryCode').value;
	paraString=paraString+'&module='+document.getElementById('module').value;
	paraString=paraString+'&bsurl='+baseurl;
	baseurl=baseurl+'jsplib/createQueryCSV.jsp';
	var praCnt=0;
	var tableType=getPropertyValue(bean['0'],'','type');
	if(tableType=='master')
	{
		while(bean['0*'+praCnt])
		{
			var paraName=bean['0*'+praCnt];
			var paravalue=document.getElementById(paraName).value;
			paraString=paraString+'&'+paraName+'='+paravalue;
			praCnt+=1;
		}
	}
	baseurl=baseurl+paraString;
	callAjax(baseurl);
	var fileName=getResultData.split('#');
	if(fileName[1]!='')
	{
			var colLblQry='';
		if(fileName[1].indexOf('~')!=-1)
		{
			colLblQry=fileName[1].split('~');
			fileName[1]=colLblQry[1];
			colLblQry=colLblQry[0];
		}
		fileName='../../config/tempxml/'+fileName[1];
		tableObject.setCSVDelimiter('!!!!');
		tableObject.clearAndLoad(fileName,function(){tableObject.selectRow(0,true);
		if(!isBlank(colLblQry))
		{
			setColumnLabels(colLblQry);
		}
		},'csv');
		document.getElementById('fetchdata').disabled=true;
		document.getElementById('fetchdata').className='disabled';
	}
	else
	{
		alert('Data Not Found')
	}
}
function setColumnLabels(colLblQry)
{
	newExecuteQuery('test','test','jsplib/exeLoadData.jsp','n',moduleName,'master',colLblQry);
	getResultData=getResultData+',';
	var colDetails=getResultData.split('),');
	for(var colCnt=0;colCnt<colDetails.length;colCnt++)
	{
		var propertyList=colDetails[colCnt].split(',');
		var columnId='';
		for(var propCnt=0;propCnt<propertyList.length;propCnt++)
		{
			var propertyValue=propertyList[propCnt].split('=');
			var propertyName=propertyValue[0].toLowerCase();
			propertyName=trim(propertyName);
			propertyValue=propertyValue[1];
			propertyValue=propertyValue.replace(')','');
			propertyValue=trim(propertyValue);
			if(propCnt==0) // column id
			{
				columnId=propertyName.split('(');
				propertyName=columnId[1];
				columnId=trim(columnId[0]);
			}
			if(propertyName=='ft') // column title
			{
				tableObject.setColLabel(getColumnNo(tableObject,columnId),propertyValue);
			}
			else if(propertyName=='st') // second level column title
			{
				tableObject.setColLabel(getColumnNo(tableObject,columnId),propertyValue,1);
			}
			else if(propertyName=='w') // column width
			{
				setPropertyValue(bean[1],columnId,'display_width',propertyValue);
			}
			else if(propertyName=='a') // column align;
			{
				setPropertyValue(bean[1],columnId,'justify',propertyValue);
			}
			else if(propertyName=='s') // column split
			{
				if(propertyValue=='y')
				{
					tableObject.splitAt(getColumnNo(tableObject,columnId));
				}
			}
			else if(propertyName=='l') // column type link
			{
				setPropertyValue(bean[1],columnId,'column_type','link');
				document.getElementById('columnlink').value=document.getElementById('columnlink').value+columnId+'('+propertyValue+'),';
			}
		}//end for(var propCnt=0;proCnt<propertList.length;propCnt++)
	}//end for(var colCnt=0;colCnt<colDetails.length;colCnt++)
}