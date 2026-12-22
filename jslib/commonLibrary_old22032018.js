//var calendarControl = new CalendarControl();
var progressBar="";
var saveWith="";
var browserName=(navigator.appName).toLowerCase();
var ieStr="microsoft internet explorer";
var documentUrl=document.URL;
var baseurl=documentUrl;
var projectName=baseurl.split("/");
projectName=projectName[3];
var projectNameLength=projectName.length;
var path=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"/";
var moduleName=baseurl.substring(path.length);
moduleName=moduleName.substring(0,moduleName.indexOf("/"));
var formObject="";
var seqFlag=0;
var textFileContent="";
var errorLineNumber="0";
var windowNM = window.dialogArguments;
var callfrom="X";
var reportStatus="P";
var saveFieldQuery=0;
var buttonId="";
var errorMessage="";
var transliterationControl;
var englishFields="";
var regionalFields="";
var errmsg = new Array();
var lastFieldName="";
var noOfTabels=0;
var showCal=0;
var helpKeyOne='F9';
var helpKeyTwo='F10';
var gdel_row_flg;
var lovquery="";
var localeName='english';
var showLovFlag = false;
try
{
localeName=document.getElementById("localeNameStr").value;
}catch(e){}
var englishFontName="Arial";
var englishFontSize="12px";
var englishFontWeight="Bold";
var localeFontName="Mangal";
var localeFontSize="12px";
var localeFontWeight="Normal";
var splitChar="`";
var fname="";
var flag = 0;
var tbnm = "";
var fnm;
var m_datatype = "";
var objOfTblNmLib;
var chkFlag=0;
var xmlFileDoc;
var xmlFileObj;
var xmlTreeDoc;
var xmlaltObj;
var xmlChildObj;

try
{
   xmlFileDoc=new ActiveXObject("Microsoft.XMLDOM");
   xmlFileObj=new ActiveXObject("Microsoft.XMLDOM");
   xmlTreeDoc=new ActiveXObject("Microsoft.XMLDOM");
   xmlaltObj=new ActiveXObject("Microsoft.XMLDOM");
   xmlChildObj=new ActiveXObject("Microsoft.XMLDOM");
}
catch(e)
{
	xmlFileDoc=document.implementation.createDocument("","",null);
	xmlFileObj=document.implementation.createDocument("","",null);
	xmlTreeDoc=document.implementation.createDocument("","",null);
	xmlaltObj=document.implementation.createDocument("","",null);
	xmlChildObj=document.implementation.createDocument("","",null);
}
var lov_bean = new Array();
var formPropertyArray = new Array(); // form proerty array 
var formPropertyValueArray = new Array(); // form proerty value array
var bean = new Array();
var xmlBean = new Array(); 
var queryFieldName = ""; 
var databaseValueArray = new Array(); // table proerty array 
var tablePropertyArray = new Array(); // table proerty array 
var tablePropertyValueArray = new Array(); // table proerty value array
var allFieldPropertyArray = new Array(); // all field property array
var fieldPropertyArray = new Array(); 
var gridObjectArray = new Array();
var comboObjectArray = new Array();
var treeObjectArray=new Array();
var projectIni = new Array();
var selectArray = new Array();
var updateArray = new Array();
var insertArray = new Array();
var deleteArray = new Array();
var updateArray_1 = new Array();
var insertArray_1 = new Array();
var deleteArray_1 = new Array();
var dictLabelArray = new Array();
var localeTitleArray = new Array();
var localeArray = new Array();
var alt_bean = new Array();
var grid_bean = new Array();
var seq_bean = new Array();
var lbl_bean=new Array();
var xmlFileArray=new Array();
var setZeroValueFlag="n";
var mapToFieldString=",";
var currentObject ="";
var fieldObject ="";
var fieldObjectId ="";
var getResultData="";
var getResultRowData="";
var getExp="";
var oldE ="";
var curE ="";
var lstValue;
var showtreeflag=0;
var showTreeOnSave=0;

var glb_lov ="";
var col_map_str = "";

var ret_keyval = 0;
var curobj = "";
var gridentflg = 0;
var grd_cl_flg = 0;
var glob_grid;
var glob_tab;
var glob_col;
var glob_row;
var gridcol_array;
var lov_grid_obj = "";
var cellval = "";
var grid_xmlfile = "";
var selRowId =0;
var selCellIndex =0;
var execute_qry_flg = 0;
var exeQryFlag = 0;
var mstExeQryFlag = 0;
var validFlag =0;
var gridObj = null;
var gridObject = null;
var valStr  =null;
var all_str = "";
var key="";












var treeValueStr="";
var treeQuery="";
var validFieldFlag=0;

var fieldLabel = "";
var ongrd = 0;
var e="";
var woresVar=0;
var matlcode ="";
var fromyear ="";
var fromno ="";
var toyear ="";
var tono ="";
var queryCode = "";
var propertyArray="";
var fromSave=0;
var prgType="";
var isrealallowflg = 0;
var mytimeout=10000;
var fmaskcol_map_str = "";
var file_exists_flg = 0;
var format_mask='dd/mm/yyyy';
var procfailed=0;
var frameworkVersion=0;
var oldValueStr="";
var newValueStr="";
// process to executed on cell edited
function doOnCellEdit(stage,rowId,cellInd,oldvalue,newvalue)					
{
   //  window.status="start function doOnCellEdit"+stage; 
	// stage = 0 : entered to cell
	// stage = 1 : Cell opened for editing
	// stage = 2 : leaving cell after change
	if(localeName!="english")
	{
	  setFontGridCodeField(this,'a');
	}
	var nocol = this.getColumnCount();
	var grid_obj = this.getHeaderCol(nocol-1);
    var gridName=this.getHeaderCol(nocol-1);
	gridObj=this;
	gridObject=this;
	selCellIndex =cellInd;
	selRowId = rowId;
	curE=getColumnNm(gridObj,cellInd);
    window.status="start function doOnCellEdit tableName="+gridName+" fieldName= "+curE
	if(localeName!="english")
	 {
		var regionalField=","+regionalFields;
		var regionalFieldId=","+curE+",";
		 if(regionalField.indexOf(regionalFieldId)!=-1)
		{
			writetostatus("Press ctrl+g For Marathi After Selection Of Marathi Language");
		}
		else
		{
			writetostatus("Press ctrl+g For English");
		}
   }	
	fieldObjectId=curE;
	//window.status= "stage ="+stage+"row="+rowId+"column="+this.getHeaderCol(cellInd);
	cellval=this.cells(rowId,cellInd).getValue();
    var tableName=this.getHeaderCol(nocol-2);
	var propertyValue=getPropertyValue(tableName,curE,"case_restriction");
	var propertyNo=getPropertyValue(tableName,curE,"case_restriction");
	var colType=gridObj.getColType(cellInd);
	if(stage == 1)
	{
		try{
		gridentflg = 1;
		glob_grid = grid_obj;
		glob_col = cellInd;
		glob_row = rowId;
		glob_tab = this.getHeaderCol(nocol-2);
		lov_grid_obj = this;
		oldValueStr=oldvalue;
		}catch(e){}
	}
	else
	{
		gridentflg = 0;
		glob_col = -1;
		glob_row = -1;
		glob_tab = "";
		glob_grid = "";
		lov_grid_obj = "";
		try
		{
			doOnExtraCellFocus(this,rowId,cellInd,curE,cellval);
		}catch(e){}
		try
		{
			var editAllowValue=getEditAllow(tableName,curE);
			var primaryKeyFields=getPropertyValue(tableName,'','primary_key_fields');
			if(!isBlank(cellval) && editAllowValue=="n" && primaryKeyFields.indexOf(curE)==-1)
			{
		    	editAllowValue=editAllowField(tableName,curE,editAllowValue);
			}
		}catch(e){}
		newValueStr=newvalue;
	}
	if(stage == 2 && (colType!='tree' && colType!='ch'))
	{	
         // window.status="in doOnCellEdit="+stage;
	  var lastCellVal=this.cells(rowId,nocol-1).getValue();
	  if(isBlank(lastCellVal))
	  {
		  lastCellVal="0";
	  }
	  if(lastCellVal.indexOf("0")!=0 &&  lastCellVal.indexOf("-1")==-1 && oldvalue!=newvalue)
	  {
		  var valueStr=this.cells(rowId,nocol-1).getValue();
		  var compVal=rowId+"~U~";
		  if(valueStr!=compVal)
		  {
			  valueStr=valueStr+"~U~";
			  this.cells(rowId,nocol-1).setValue(valueStr);
		  }
	  }
	  for(grval=0;grval<grid_bean.length;grval++)
		{
			
			if(grid_bean[grval] == grid_obj)
			{
				var grd_ary = grid_bean[""+grval+"*"+grval+"*"+grval].split(",");
				var ch;
				if(grd_cl_flg == 0)
				{
					cellval = this.cells(rowId,cellInd).getValue();
				    propertySetting(curE,propertyNo,propertyValue);
					ch = validate_grid(this,rowId,cellInd,grd_ary[cellInd],cellval);
					var enablePaging=getPropertyValue(tableName,"","enablePaging").toLowerCase();
				   if(enablePaging=="y")
				   {
					   gridButtonVisible(false);
				   }
				   else
				   {
					  gridButtonVisible(true);
				   }

				}
				if(gdel_row_flg == 1)
				{
					cellval = this.cells(rowId,cellInd).getValue();
				    propertySetting(curE,propertyNo,propertyValue);
					ch = false;
					gdel_row_flg = 0;
				}	

				var c = this.cell;
				if(ch==false)
				{
					if (c.parentNode._locked)
						return false;
					this.editor = this.cells4(c);
					if(this.editor!=null)
					{
						
						if (this.editor.isDisabled()) 
						{

							this.editor=null;
							return false;
						};
						c.className+=" editable";
						if(this.callEvent("onEditCell",[0,this.row.idd,this.cell._cellIndex])!=false)
						{
							this._Opera_stop=(new Date).valueOf();
							propertySetting(curE,propertyNo,propertyValue);

							this.editor.edit();
							this.callEvent("onEditCell",[1,this.row.idd,this.cell._cellIndex]);
							errorLineNumber="1";;
							c.setValue(cellval);
						}
						else
						{
							this.editor=null;
						}
					}
				}
				else
				{
					this.cells(rowId,cellInd).setValue(cellval);
					grd_cl_flg = 0;
					if(cellval=="")
					{
						return true;
					}
					
				}
				return cellval;
			}
		}
					
		this.editor=null;
		return cellval;
	}
	if(colType=='tree')
	{
		return cellval;
	}
	if(colType=='ch')
	{
		return true;
	}
//alert(stage+"---"+rowId+"---"+cellInd+"-----"+cellval+"****");
    //  window.status="end function doOnCellEdit stage="+stage+"--rowId="+rowId+"--cellInd="+cellInd+"---cellval="+cellval+"****";
// }
}


function rtrim(str)
{
    var l = str.length;
    for (i=l-1; i>=0; i--)
    {
        var c = str.substr(i,1);
        if (c != ' ')
           break;
    }
    return (str.substring(0,i+1));
};

function ltrim(str)
{
    var l = str.length;
    for (i=0; i<l; i++)
    {
        var c = str.substr(i,1);
        if (c != ' ')
           break;
    }
    return (str.substring(i));
};

function trim(str)
{ 
    if(str)
    {
    	str = ltrim(rtrim(str));
    }
    return (str);
};

function convDateToStr(sdt)
{
    var str = "";
    var mon = sdt.getMonth() + 1;
    str = str + sdt.getDate() + "/" + mon + "/" + sdt.getFullYear();
    return str;
}

function lastDateOfMonth(yyyy,mm,dors)
{
    var mondays = new Array('31','28','31','30','31','30','31','31','30','31','30','31');
    if (yyyy % 4 == 0)
       mondays[1] = 29;

    var lstexdt = new Date(yyyy, mm-1, mondays[mm-1]);
    if(dors.toUpperCase() == "D")	
    	return lstexdt;
    else
    	return convDateToStr(lstexdt);
}

function getDate(d)
{
//alert("----for date---"+d);
   if(d.toUpperCase()=="TODAY")
   {
        var d1 = new Date();
        var vd = convDateToStr(d1);
   }
   else
   {
        var vd = is_valid_date(d);
        if (!vd)
        	return false;

	var vdt = new Date(findYear(d),findMonth(d)-1,findDate(d));
//alert("======vdt====="+vdt+"===="+findYear(d)+"===="+findMonth(d)+"===="+findDate(d));
	vd=convDateToStr(vdt);
//alert("=========vd======="+vd);
   }
   return vd;
}

function getDateTime(d)
{
	
   if(d.toUpperCase()=="TODAY")
   {
        var d1 = new Date();
        var vdtm = d1.getTime();
   }
   else
   {
        var vd = is_valid_date(d);
        if(!vd)
        	return false;
        var vdt = new Date(findYear(vd),findMonth(vd),findDate(vd));  
        var vdtm = vdt.getTime();
   }
   return vdtm;
}

function compareDate(d1,d2)
{
//alert(d1 +"--d1---d2--"+d2);
	var vdtm1 = is_valid_date(d1);
	var vdtm2 = is_valid_date(d2);

	vdtm1 = getDate(d1);
	vdtm2 = getDate(d2);
//alert(vdtm1 +"--vdtm1--"+vdtm2);
	var vdt1 = new Date(findYear(vdtm1),findMonth(vdtm1)-1,findDate(vdtm1));
	var vdt2 = new Date(findYear(vdtm2),findMonth(vdtm2)-1,findDate(vdtm2));

	vdt1 = vdt1.getTime();
	vdt2 = vdt2.getTime();
//alert(vdt1 +"--vdt1--"+vdt2);
	if(vdt1 > vdt2)
	{
		return 1;
	}
	else
	{
		if(vdt1 == vdt2)
			return 0;
		else
			return -1;
	}

}
function daysBetween(d1,d2)
{
    var vdtm1 = is_valid_date(d1);
    var vdtm2 = is_valid_date(d2);
    
    vdtm1 = getDateTime(d1);
    vdtm2 = getDateTime(d2);

    return (vdtm2-vdtm1)/(1000*60*60*24);
}
function ageBetween(gd1,gd2)
{
    var d1 = getDate(gd1);
    var d2 = getDate(gd2);
  
    var m1 = findMonth(d1);
    var m2 = findMonth(d2);
    
    var y1 = findYear(d1);
    var y2 = findYear(d2);

    var dt1 = findDate(d1);
    var dt2 = findDate(d2);

    var mts;
    var yrs;
    var dys;	
    
/*    if((m1 == m2) && (dt1 < dt2))
    {
    	dys = dt2 - dt1;
    	mts = 0;
    	yrs = y2 - y1;	
    }
    else if((m1 < m2) && (dt1 < dt2)) 
    {
    	dys=dt2 - dt1;
    	mts=m2 - m1;
    	yrs = y2 - y1;	
    }
    else if((m1 > m2) && (dt1 < dt2))
    {
    	dys=dt2 - dt1;
    	mts=(12 - m1) + m2;
       	yrs = (y2 - y1) - 1;	
    }
    else if((m1 == m2) && (dt1 > dt2))
    {
    	dys = (findDate(lastDateOfMonth(y2,(m1-1),"s")) - dt1) + dt2;
    	mts = 11;
    	yrs = (y2 - y1) - 1;	
    }
    else if((m1 < m2) && (dt1 > dt2)) 
    {
    	dys=(findDate(lastDateOfMonth(y2,m1,"s")) - dt1) + dt2;
    	mts=(m2 - m1)-1;
    	yrs = y2 - y1;	
    }
    else if((m1 > m2) && (dt1 > dt2))
    {
    	dys=(findDate(lastDateOfMonth((y2-1),m1,"s")) - dt1) + dt2;
    	mts=((12 - m1) + m2)-1;
       	yrs = (y2 - y1) - 1;	
    }
    	
    var str = "Years - "+yrs+"  Months - "+mts+"  Days - "+dys;	
*/  var str = "M1--"+dt1+"-M2--"+dt2;    return str;
}

function RemoveSpaces(str)
{
    var ostr = trim(str);
    var newstr = "";
    for (i=0; i<ostr.length; i++)
    {
        var c = ostr.substr(i,1);
        if (c != ' ')
           newstr = newstr + c;
    }
    return newstr;
}

function findDate(dstrTemp)
{
   var dstr= is_valid_date(dstrTemp);
  
   if ( dstr )
   {
	var dt = 0;
	var p = dstr.indexOf('/');
	if (p >= 0)
	{
	    var san = dstr.substr(0,p);
//	    dt = parseInt(dstr.substr(0,p));
	    dt = (san*1);	
	    return dt;
	}
    }
    else
    	return dstr;
}


function findMonth(dstrTemp)
{
   var dstr= is_valid_date(dstrTemp);
   if ( dstr )
   {
        var dt = 0;
	var p = dstr.indexOf('/');
	var q = dstr.indexOf('/',p+1);
	if (q >= 0 && p >= 0)
	{
		var san = dstr.substring(p+1,q);
//		dt = parseInt(dstr.substring(p+1,q));
		dt = (san*1);
		return dt;
	}
   }
   else
      return dstr;
}

function findYear(dstrTemp)
{
   var dstr= is_valid_date(dstrTemp);
   if ( dstr )
   {
   	var dt = 0;
   	var p = dstr.lastIndexOf('/');
   	if (p >= 0)
   	{
	   var san = dstr.substring(p+1);
//   	   dt = parseInt(dstr.substring(p+1));
	   dt = (san*1);	
   	   return dt;
   	}
   }
   else
      return dstr;
}

function convrt_to_valdate(tdate)
{
	var tempval=is_valid_date(tdate);
	
	var dt=Number(findDate(tempval));
	var dm=Number(findMonth(tempval));
	var dy=Number(findYear(tempval));
	var tempdt="";
	var tempdm="";
	var tempdy="";
	var aa="";
	if(dt<10)
	tempdt="0"+dt;
	else
	tempdt=dt;
	if(dm<10)
	tempdm="0"+dm;
	else
	tempdm=dm;
	aa=tempdt+"/"+tempdm+"/"+dy;
	//alert(aa+"***"+dt+"---"+dm+"--"+dy);
	return aa;
	
}


function is_valid_date(testdate)
{
	var tableName=getTableName(fieldObjectId);
	var tableType=getPropertyValue(tableName,'','type');
	var formatMask=getPropertyValue(tableName,fieldObjectId,'format_mask');
	
    testdate = RemoveSpaces(testdate);
    if (! contain_only(testdate,"./-~d"))
	{
		    //alert();
		flagAndFocusSet(tableType,fieldObjectId,"1012^","","",1);
		return false;
	}

    testdate = replacestr(testdate,'.','/');
    testdate = replacestr(testdate,'-','/');
	
	//alert(testdate+"=========="+occurs(testdate,'/'));
    if (occurs(testdate,'/') != 2)
	{		
		flagAndFocusSet(tableType,fieldObjectId,"1013^"," : "+formatMask,"",1);
		return false;
	}

    var cnt = 1;
    var p = 0;
    do 
    {
        var q = testdate.indexOf('/',p);
//		alert("cnt "+ cnt + " q --"+ q );
        if (q >= 0)
        {
           if (cnt == 1)
           {
              var dd = testdate.substring(0,q);
			  //alert(dd.length);
			  if(Number(dd.length)==1 || Number(dd.length)==2)
			  {
				 dd=dd;
			  }
			  else
			  {
				  flagAndFocusSet(tableType,fieldObjectId,"Day Contains One Or Two Digit Number.","","",1);
				  return false;
			  }
//		alert("dd "+ dd+ " q --"+ q);
           }
           else if (cnt == 2)
           {  
              var mon = (testdate.substring(p,q));
			  //alert(((testdate.substring(p,q))).length);
			  if(Number(mon.length)==1 || Number(mon.length)==2)
			  {
				 mon=Number(mon);
			  }
			  else
			  {
				  flagAndFocusSet(tableType,fieldObjectId,"Month Contains One Or Two Digit Number.","","",1);
				  return false;
			  }
//		alert("mon "+ Number(mon)+"--p--"+p+"-- q --"+ q);
              if (mon < 1 || mon > 12)
              {

				 flagAndFocusSet(tableType,fieldName,"1009^","","",1);
                 return false;
              }

              var yr = testdate.substr(q+1);
              if (yr.length != 4 || Number(yr) < 1900 || Number(yr) > 9999)
              {

				  flagAndFocusSet(tableType,fieldObjectId,"1010^","","",1);
				  return false;
              }
              	
              var r = testdate.indexOf('/');
              if (! (checkDateDays(yr, mon, testdate.substring(0,r))))
              {
				  flagAndFocusSet(tableType,fieldObjectId,"1011^","","",1);
              	  return false;
	       }
           }
        }
        else
           break;
        cnt++;
        p = q+1;
    }while (q > -1)
    return (testdate);
}

function checkDateDays(yyyy, mm, dd1)
{
    yyyy = parseInt(yyyy);
    mm = parseInt(mm);
//    dd = parseInt(dd1);
    dd = Number(dd1);
    var mondays = new Array('31','28','31','30','31','30','31','31','30','31','30','31');
    if (yyyy % 4 == 0)
        mondays[1] = 29;

    var mdays = mondays[mm-1];    
    if (dd < 1 || dd > mdays)
    {
       return false;
    }       
    return true;
}


function contain_only(src, mexp)
{
    cd = 'N';
    capad = 'N';
    smlad = 'N';
    
    if (mexp.indexOf('~d') >= 0)
    {
       cd = 'Y';
       mexp = replacestr(mexp,'~d', '');    
    }

    if (mexp.indexOf('~A') >= 0)
    {
       capad = 'Y';
       mexp = replacestr(mexp,'~A', '');    
    }

    if (mexp.indexOf('~a') >= 0)
    {
       smlad = 'Y';
       mexp = replacestr(mexp,'~a', '');    
    }

    var arr = "";
    for (i=0; i<mexp.length; i++)
    {
       arr = arr + mexp.substr(i,1);
    }
    if (cd == 'Y')
    {  
       for (j=0;j<=9;j++,i++)
       {
           arr = arr + j;
       }
    }
    if (capad == 'Y')
    {  
    	arr = arr + "ABCDEFGHIJKLMONPQRSTUVWXYZ";
    }
    
    if (smlad == 'Y')
    {  
    	arr = arr + "abcdefghijklmnopqrstuvwxyz";
    }
    for (i=0; i<src.length; i++)
    {
        var c = src.substr(i,1);
        if (arr.indexOf(c) < 0)
           return false;
    }
    return true;
};

function replacestr(org, fnd, rep)
{
    var p = -1;
    var s3 = "";
    do
    {
        var q = org.indexOf(fnd,p+1);
        if (q >= 0)
        {
           s3 = s3 + org.substring(p+1,q) + rep;
           p = q + fnd.length-1;
        }
        else
        {
           s3 = s3 + org.substring(p+1);
           break;
        }
    }
    while (p > 0)
    return (s3);
};

function occurs(src, fnd)
{
    var p = 0;
    var cnt = 0;
    do
    {
        p = src.indexOf(fnd, p);
        if (p < 0)
           break;
        
        p++;
        cnt++;
    }
    while (p >= 0);
    return cnt;
}

function notAllowedChars(val, invalidCharStr)
{
	   
	for(var i=0;i<val.length;i++) 
	{ 
	    
		if (invalidCharStr.indexOf(val.charAt(i))!=-1)
		{
			
		    return false;
		}
	}
 	return true;	
}


function isCodeField(str)
{
	var string="ABCDEFGHIJKLMNOPQRSTUVWXYZ-_0123456789./";
	str = str;
    if (str.charAt(0) == '-' || str.charAt(0) == '_' || str.charAt(0) == '.' || str.charAt(0) == '/')
        return false;												   
		
	for(var i=0;i<str.length;i++) 
	{
		if (string.indexOf(str.charAt(i))==-1)
			return false;
	}
	return true;
}

function isUpperCase(str)
{
	if (str.toUpperCase() != str)
	{ 
	   return false;
	}
	return true;
}

function isLowerCase(str)
{
	if (str.toUpperCase() != str)
	{ 
	   return false;
	}
	return true;

/*

    var string="abcdefghijklmnopqrstuvwxyz -_0123456789";
	for(var i=0;i<str.length;i++) 
		if (string.indexOf(str.charAt(i))==-1)
			return false;
	return true;
*/	
}


//-------------------------------------------------------------------
// isArray(obj)
// Returns true if the object is an array, else false
//-------------------------------------------------------------------
function isArray(obj){return(typeof(obj.length)=="undefined")?false:true;}

//-------------------------------------------------------------------
// isInteger(value)
//   Returns true if value contains all digits
//-------------------------------------------------------------------
function isInteger(val)
{
	if (isBlank(val))
	{
		return false;
	}
	for(var i=0;i<val.length;i++)
	{
		if(!isDigit(val.charAt(i)))

		{
			return false;
		}	
	}
	return true;
}

//-------------------------------------------------------------------
// isBlank(value)
//   Returns true if value only contains spaces
//-------------------------------------------------------------------
function isBlank(val)
{
	if(val==null){return true;}
	if(val=="null"){return true;}
	if(val==""){return true;}
	if(val=="`"){return true;}
	if(val=="undefined"){return true;}
	for(var i=0;i<val.length;i++)
	{
		if ((val.charAt(i)!=' ')&&(val.charAt(i)!="\t")&&(val.charAt(i)!="\n")&&(val.charAt(i)!="\r"))
		{
			return false;
		}
	}
	return false;
}

//-------------------------------------------------------------------
// isDigit(value)
//   Returns true if value is a 1-character digit
//-------------------------------------------------------------------
function isDigit(num) 
{
	if (num.length>1)
	{
		return false;
	}
	var string="1234567890";
	if (string.indexOf(num)!=-1)
	{
		return true;
	}
	else
	{
		return false;
	}
}

//-------------------------------------------------------------------
// isNumeric(value)
//   Returns true if value contains a positive float value
//-------------------------------------------------------------------
function isNumeric(val){return(parseFloat(val,10)==(val*1));}

//-------------------------------------------------------------------
// isNull(value)
//   Returns true if value is null
//-------------------------------------------------------------------
function isNull(val){return(val==null);}

function isallowedChar(val, str) 
{
	if (val.length>1){return false;}
	if (str.indexOf(val)!=-1){return true;}
	return false;
}

function setIfSelOptByValue(selid,val)
{
	//var ol = selid.options;
	var indx;
	var s=0;
	for(s=0;s<selid.length;s++)
	{
		if(selid.options[s].value == val)
		{
			indx = s;	
			break;
		}
	}
	selid.options[indx].selected=true;					
}

function encrypt(INPASS)
{
	var STRING_IN  = new String(" zirYqN8sK1bJ0cZwVjpUuRB3aMDoEkTxSy5eGPvLdn27AXhWgItHQ94Cm6FO#$_lf");
   	var STRING_OUT = new String(" _$#ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789");
	var dt = (new Date().getMonth()+1) % 33;
	OFFSET = (new Date().getSeconds() % 32 + dt);
	var temp_outpass2 = STRING_IN.substr(OFFSET,1);
	OUTPASS = STRING_IN.substr(OFFSET,1);
  	STRING_IN = STRING_IN + STRING_IN;
  	STRING_IN = STRING_IN.substr(OFFSET,65);
	for(i=0;i<INPASS.length;i++)
	{
		var inx = STRING_IN.indexOf(INPASS.charAt(i));
		temp_outpass2 = temp_outpass2+STRING_OUT.charAt(inx);
	}
	temp_outpass2 = OUTPASS+temp_outpass2;
	return temp_outpass2;
}

function decrypt(OUTPASS)
{
	var STRING_IN  = " zirYqN8sK1bJ0cZwVjpUuRB3aMDoEkTxSy5eGPvLdn27AXhWgItHQ94Cm6FO#$_lf";
	var STRING_OUT = " _$#ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
	var OFFSET = STRING_IN.indexOf(OUTPASS.substr(1,1));
	STRING_IN = STRING_IN+STRING_IN;
	STRING_IN = STRING_IN.substr(OFFSET,65);
	var temp_outpass2 = new String();
	var outpass2 = OUTPASS.substr(2,OUTPASS.length);
	for(i=0;i<outpass2.length;i++)
	{
		var inx = STRING_OUT.indexOf(outpass2.charAt(i));
		temp_outpass2 = temp_outpass2+STRING_IN.charAt(inx,inx+1);
	}
	return temp_outpass2;

}

function getDB_user_password_path()
{
	rtstr=getIniIdValue('username')+"~";
	rtstr=rtstr+getIniIdValue('password')+"~";
	rtstr=rtstr+getIniIdValue('path')+"~";
 	return rtstr;
}


function showAlert(id,msg1,msg2,but)
{
	//alert(id+"==="+msg1+"==="+msg2+"==="+but);
//alert(errorMessage+"=="+buttonId+"==="+fieldObjectId+"==="+fieldObject.id+"==="+validFieldFlag+"==="+validFlag);
   writetostatus("");
   if(errorMessage!="")
   {
     //alert("1=="+errorMessage);
	 errorMessage="";
   }
   else
   {
	try
	{
		 if(buttonId=="Close" || buttonId=="Return" || buttonId=="exit"|| buttonId=="Reset" || buttonId=="link")
		 {
			 validFieldFlag=0;
			 validFlag=0;
			 if(buttonId=="Return")
			 {		 
				 returnToMenu();
			 }
			 else if(buttonId=="Reset" || buttonId=="link") 
			{
				resetForm_fun();


			}
			return;	 
		 }
	}catch(e){}
	
	
	var msgText="";
	msgText= create_Text(id);
	msgText = trim(msgText)+ create_Text(msg1);
	//alert(msgText);
	msgText = trim(msgText)+ " "+create_Text(msg2);
	var val;
	//alert (but);
	if(localeName=="english")
	{
		if(but == 1)	
		{
					//alert("1");
			val = window.alert(msgText);

	//		val = true;
		}
		else
		{
					//alert("2");
			val = window.confirm(msgText);
		}
		try
		{
			if(gridObject!="")
			{
				var  selRowId=gridObject.getSelectedId();
				if(selRowId!="")
				gridButtonVisible(true);
			}
		}catch(e){}
		return val;
	}
	else
	{
		//alert(baseurl);
	   	var localeAlertWindow = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	   	localeAlertWindow = localeAlertWindow+"/jsplib/localeAlert.jsp";
	
		var localeAlertObj=new Object();
		localeAlertObj.alertButton=but;
		localeAlertObj.alertText=msgText;
		var oklabel=getDictLabels('ok');
		//alert(oklabel);
		if(oklabel!="")
		{
		 localeAlertObj.ok=oklabel;
		}
		else
		{
		 localeAlertObj.ok="Ok";
		}
		var okcancellabel=getDictLabels('okcancel');
		//alert(okcancellabel);
		if(okcancellabel!="")
		{
		 localeAlertObj.okcancel=okcancellabel;
		}
		else
		{
		 localeAlertObj.okcancel="Cancel";
		}
		validFieldFlag=0;
	   	var retval = window.showModalDialog(localeAlertWindow,localeAlertObj,"dialogHeight:150px; dialogWidth:500px; dialogTop:300; dialogLeft:350; edge:Sunken; center:yes; resizable:no; dialogStatus:no; scroll:no;");
//	   	var retval = window.open(localeAlertWindow,localeAlertObj,"dialogHeight:150px; dialogWidth:500px; dialogTop:300; dialogLeft:350; edge:Sunken; center:yes; resizable:no; dialogStatus:no; scroll:no;model=yes;");
		val=retval.retstr;
		validFieldFlag=0;
	    return val;
	}
   }
   writetostatus("");

}



function create_Text(id)
{
	var ret_text = "";
	try{
	    var cnt = id.indexOf('^');
	    var st;
		if(cnt != -1)
		{
			var div1 = id.split('^');
			for(st=0;st<div1.length-1;st++)
			{
				if (alt_bean[div1[st]])
				{
					ret_text = ret_text+"  "+alt_bean[div1[st]];
				}
				else
				{
					ret_text = ret_text + id +" ";
					break;
				}
			}
		}
		else
		{
			ret_text = ret_text + id +" ";
		}
	}
	catch(e){};
	return ret_text;
}

function generatePopup(item,msg,addNewReq)
{
	var val_txt = msg.split('#');
   	var txtarray = new Array();
   	var valarray = new Array();
   	var cdnm;
	var item_id = document.getElementById(item);
	var len = item_id.length;
	for(il=0;il<len;il++)
	{
		item_id.remove(0);
	}

   	for(h=0;h<val_txt.length; h++)
   	{
   		cdnm = val_txt[h].split('~');
   		txtarray[h] = cdnm[0];
   		valarray[h] = cdnm[1];
   	}
	//alert(txtarray+"---"+item_id.id+"--"+addNewReq+"---"+txtarray.length+"---");//+addNewReq == 'O'
	if(addNewReq == 'Y')
	{
		var opt = document.createElement('option');
		opt.text = "Add New";
		opt.value = "N";
		item_id.add(opt); 
	}
	if(addNewReq == 'O')
	{
		var opt = document.createElement('option');
		opt.text = "None";
		opt.value = "";
		item_id.add(opt); 
		//alert(opt.text);
	}

	for(m=1;m<txtarray.length;m++)
	{
		var opt = document.createElement('option');
		opt.text = txtarray[m];
		opt.value = valarray[m];
		item_id.add(opt); 
	}
}

function validate(fieldName,fieldValue)
{
 //alert(fieldObjectId);
   browserName=navigatorName();
	if(browserName=='IE')
	{
		if(validFieldFlag==1)
		{
			validFieldFlag=0;
			validFlag=0;
			key="";
			return true;
		}
	}
	if(key=="" && showLovFlag)
	{
		 filedObjectId=fieldName;
		 return true;
	}
 
 var tableName=getTableName(fieldName);
 window.status = "start of function validate function with tableName="+tableName+" fieldName = "+fieldName;
//alert(tableName);
 var tableNo=getTableNo(tableName);
 var tableType=getPropertyValue(tableName,"",'type').toLowerCase();
 var fieldNo=getFieldNo(tableName,fieldName);
 var fieldPropertyString="";
 var propertyNo=0;
 var primaryKeyFields=getPropertyValue(tableName,"",'primary_key_fields').toLowerCase();
 var lastField="";
 fieldObjectId=fieldName;
 if(primaryKeyFields!="")
 {
  lastField=primaryKeyFields.split(",");
  lastField=lastField[lastField.length-1];
 }
 var columnName=getPropertyValue(tableName,fieldName,'column_nm').toLowerCase();
 if(columnName=="")
 {
   columnName=fieldName;
 }
 //window.status = "  tableType = "+tableType+" tableName ="+tableName+"==="+fieldName+"frameworkVersion="+frameworkVersion;
 if(tableType=='master' && Number(frameworkVersion)>0)
 {
   var propertyValue=getPropertyValue(tableName,fieldName,"case_restriction").toLowerCase();
 //window.status = "  tableType = "+tableType+" tableName ="+tableName+"=fieldName="+fieldName+"=propertyValue="+propertyValue;
   if(propertyValue=='u' || propertyValue=='l' || propertyValue=='t')
   {
     var propertyNo=getPropertyValue(tableName,fieldName,"case_restriction");
     propertySetting(fieldName,propertyNo,propertyValue);
   }
   fieldValue=document.getElementById(fieldName).value;
 }
 //validFieldFlag=0;
 propertyNo=0;
 while(bean[tableNo+"*"+fieldNo+"*"+propertyNo])
 {
    fieldPropertyString=fieldPropertyString+allFieldPropertyArray[tableNo+'*'+fieldNo+'*'+propertyNo]+",";
    propertyNo++;
 }
 try
 {
	//var abc=document.getElementById(bean[tableNo+"*"+fieldNo]).value;
	//var promtIdValue=getPropertyValue(tableName,fieldName,"prompt_id");
	fieldLabel="";
	if(tableType=="master")
	{
		fieldLabel=	getPropertyValue(tableName,fieldName,"prompt");
		fieldLabel=fieldLabel.replace("[F9]","");
		fieldLabel=fieldLabel.replace("*","");
	}
	else
	{
		gridObject=getGridObject(tableName);
		fieldLabel=gridObject.getHeaderCol(fieldNo);
		try
		{
			fieldLabel=trim(gridObject.getHeaderCol(fieldNo,1))+' '+trim(fieldLabel);
		}catch(e){}
		fieldLabel=fieldLabel.replace("[F9]","");
		fieldLabel=fieldLabel.replace("*","");
		//fieldLabel=getLabel(promtIdValue);
	}
 }catch(e){}
 var treeStr=getFormPropertyValue('tree');
 if(treeStr!=null && showTreeOnSave==0)
 {
	 var treeStr_1=treeStr.split("#");
	 treeValueStr="";
	 for(var t=0;t<treeStr_1.length;t++)
	 {
		// window.status = "validate in tree loop And t="+t;
		 var treeItemName=treeStr.split("~");
		 if(treeItemName[2]==fieldName)
		 {
			 if(treeItemName[3]!='null')
			   {
				   var itemList=treeItemName[3].split(",");
				   for(var v=0;v<itemList.length;v++)
				   {
					   treeValueStr=treeValueStr+document.getElementById(itemList[v]).value;
				   }
			   }
			   showTreeOnDiv(treeValueStr,treeItemName[1],treeObjectArray[t]);
			   break;
		 }
	 }
 }
 var tri = validateField(tableName,fieldName,fieldValue, fieldPropertyString,fieldLabel);
 var fieldMapQuery=getPropertyValue(tableName,fieldName,'fieldquery_map');
 if (fieldMapQuery!="" && fieldValue!="" && tri==true && Number(frameworkVersion)>0)			
 {
      if(tableType=='master' && saveFieldQuery==0)
      {
	    var fieldQuery=getPropertyValue(tableName,fieldName,'fieldquery');
	    tri=fieldExecuteQuery(tableName,tableType,fieldName,fieldQuery);
      }
 }
 try
 {
	if(tri.indexOf("/")!= -1)
	{
		document.getElementById(fieldID).value = tri;
		return true;
	}
 }
 catch(e){}
try
 {
	 if(tri==true && primaryKeyFields.indexOf(columnName)!=-1 && lastField!=columnName)
	 {
	    document.getElementById(fieldName).readOnly=true;
	 }
 }
 catch(e){} 
 //window.status = "end of function validate ";
 
 return tri;
 
}

function validateField(tableName,fieldName,fieldValue, fieldPropertyString,fieldLabel)
{
	//window.status = "start of function validateField ";
//	alert(validFieldFlag+"==="+tableName+"=="+fieldName);
	if(validFieldFlag==1)
	{
		validFieldFlag=0;
		validFlag=0;
		key="";
		return false;
	}
	if(key==helpKeyOne || key == helpKeyTwo)
	{
		validFieldFlag=0;
		validFlag=0;
		key="";
		return false;
	}
	else
	{
	     var fieldPropertyArray=fieldPropertyString.split(",");
	     for(var i=0;i<fieldPropertyArray.length-1 ;i++)
	     {
		var fieldPropertyName= fieldPropertyArray[i].toLowerCase();
//		window.status = "in validateField function check property ="+fieldPropertyName;
		
		var fieldPropertyValue=trim(getPropertyValue(tableName,fieldName,fieldPropertyName).toLowerCase());
		var tableType=getPropertyValue(tableName,'','type').toLowerCase();
		var propertyNameStr=",highest_value,lowest_value,";
		if(propertyNameStr.indexOf(","+fieldPropertyName+",")!=-1 && fieldPropertyValue!="")
		{
			var tbNm=getTableName(trim(fieldPropertyValue));
			var tbTyp=getPropertyValue(tbNm,"","type");
			try
			{
				fieldPropertyValue=document.getElementById(trim(fieldPropertyValue)).value;
			}catch(e){}
			if(tbTyp=="master")
			{
				try
				{
					fieldPropertyValue=document.getElementById(trim(fieldPropertyValue)).value;
				}catch(e){}
			}
			else if(tbTyp=="detail")
			{
				try
				{
					var gridObject=getGridObject(tbNm);
					var  selRowId=gridObject.getSelectedId();
					var  selCellIndex=getColumnNo(gridObject,fieldPropertyValue);
					fieldPropertyValue=gridObject.cells(selRowId,selCellIndex).getValue();
				}
				catch(e){}
			}
		}
		var fieldRequiredPropertyValue=getPropertyValue(tableName,fieldName,'required').toLowerCase();
		var fieldDataTypePropertyValue=getPropertyValue(tableName,fieldName,'datatype').toLowerCase();
//	alert(validFieldFlag+"==="+fieldName+"=="+fieldValue+"==="+tableName+"==="+fieldPropertyName+fieldPropertyValue);
	/*	if(fieldPropertyName=="not_allowed_char")
               {
                       fieldPropertyValue="$~!#&|<>^{}[]'";
               }*/
			   
			  /* if(fieldDataTypePropertyValue=="date")
				  {
					  alert(fieldPropertyName);
				  }*/
		if(fieldPropertyValue!="")
		{
			//alert(tableName+"==="+fieldName+"==="+fieldPropertyName+"==="+fieldPropertyValue);
			if (fieldPropertyName=='required' && fieldPropertyValue=="y") 
			{
			   if (isBlank(fieldValue))
				{
					flagAndFocusSet(tableType,fieldName,fieldLabel,"8^","",1);
					return false;
				}
			}
			var dataTypeInt='number,real,float,int';
			if (fieldValue !="" && dataTypeInt.indexOf(fieldDataTypePropertyValue)!=-1)
			{
				while(fieldValue.indexOf(",")!=-1)
			        {
			          fieldValue=fieldValue.replace(",","");
		            }
					if(fieldPropertyName=='format_mask')
					{
					var selectQry="select to_char("+fieldValue+",'"+fieldPropertyValue+"') test from dual ";
					getResultData="";
					newExecuteQuery(bean[0],curE,"jsplib/exeLoadData.jsp","n",moduleName,'master',selectQry);
					if(getResultData!="")
					{
	   			      fieldValue=getResultData;
	   			      try
				      {
				   	    document.getElementById(fieldName).value=fieldValue;
				      }
				      catch(e)
				      {
				         var gridNo=getGridNo(tableName);
				         selRowId=gridObjectArray[gridNo].getSelectedId();
				         selCellIndex=getColumnNo(gridObjectArray[gridNo],fieldName);
				  	     gridObjectArray[gridNo].cells(selRowId,selCellIndex).setValue(fieldValue);
				      }
	   		         }
	   		        }
			}
			if (fieldPropertyName=='datatype')
			{			   
			  //alert(fieldValue);
			    switch(fieldPropertyValue)
			    {
				  case "int":
				  {
					if(fieldValue!="")
					{
						if (isInteger(fieldValue))
							break;
						else
						{
							//alert("validat");
							flagAndFocusSet(tableType,fieldName,fieldLabel,"500^","",1);
							return false;
						}
					}
					else
					{
						break;
					}
				  }
				  case "number":
				  case "real":
				  case "float":
				  {
					if(fieldValue!="")
					{
					   if (isNumeric(fieldValue))
					   {
						break;
					   }
					   else
					   {
						   flagAndFocusSet(tableType,fieldName,fieldLabel,"501^","",1);
						   return false;
					    }
					}
					else
					{
						break;
					}
				  }
				  case "date":
				  {
					try
					{
						if (fieldPropertyValue=="dd/mm")
						{
							fieldValue=fieldValue+"/2008";
							format_mask='dd/mm';
						}
						else
						{
							format_mask='dd/mm/yyyy';
						}
						//alert(isNull(fieldValue) +"=="+isBlank(fieldValue));

						if (fieldRequiredPropertyValue=="y" && (isNull(fieldValue) ||isBlank(fieldValue)))
						{
							flagAndFocusSet(tableType,fieldName,fieldLabel,"8^"," : "+format_mask,1);
							return false;
						}

						else if(fieldValue!="")
						{
							if(is_valid_date(fieldValue)==false)
							{
								if(tableType=="master")
								{
								   document.getElementById(fieldName).focus();
								}
								return false;
							}
						    break;

						}
						//return true;
					}
					catch(e){}
					//return false;

				}
				case "char":
				case "varchar2":
				case "varchar":
				{
					break;
				}
			     }
			}
			if (fieldPropertyName=='min_length' && fieldValue!="") 
			{
			   if (!isNull(fieldValue) || !isBlank(fieldValue))
			    {
				   if (Number(fieldValue.length) < Number(fieldPropertyValue))
				   {
					   validFlag=1;
					   validFieldFlag=1;
					   var minLbl="Minimum";
					   if(localeName!="english")
					   {
					      minLbl=getDictLabels(minLbl);
					   }
					   flagAndFocusSet(tableType,fieldName,fieldLabel," "+minLbl+" "+fieldPropertyValue,"3^",1);
				       return false;
				   }
			     }
			}	
			if (fieldPropertyName=='max_length' && fieldValue!="")
			{
				if (!isNull(fieldValue) || !isBlank(fieldValue))
				{
				   if (Number(fieldValue.length) > Number(fieldPropertyValue))
				   {
					validFlag=1;
					validFieldFlag=1;
					var maxLbl="Maximum";
				    if(localeName!="english")
				    {
					  maxLbl=getDictLabels(maxLbl);
				    }
					flagAndFocusSet(tableType,fieldName,fieldLabel," "+maxLbl+" "+fieldPropertyValue,"3^",1);
					return false;
				   }
				}
			}	
			if (fieldPropertyName=='lowest_value' && fieldValue!="")
			{
			  var dataTypeStr="int,number,real,float";
			  if (dataTypeStr.indexOf(fieldDataTypePropertyValue)!=-1)
			  {
			      if (Number(fieldValue) <  Number(fieldPropertyValue))
			      {
					  flagAndFocusSet(tableType,fieldName,fieldLabel,"504^",fieldPropertyValue,1);
				      return false;
			      }
			  }
			  var dataTypeStr="date";
			  if (dataTypeStr.indexOf(fieldDataTypePropertyValue)!=-1)
			  {
			      var compValue=compareDate(fieldValue,fieldPropertyValue);
			      if (compValue==-1)
			      {
					  flagAndFocusSet(tableType,fieldName,fieldLabel,"504^",fieldPropertyValue,1);
				      return false;
			      }
			  }			 
			  /*var dataTypeStr="char,varchar,varchar2";
			  if (dataTypeStr.indexOf(fieldDataTypePropertyValue)!=-1)
			  {
			      if (fieldValue <  fieldPropertyValue)
			      {
				showAlert(fieldLabel,"504^",fieldPropertyValue,1);
				return false;
			      }
			  }*/
			}
			if (fieldPropertyName=='highest_value' && fieldValue!="" )
			{ 
			  var dataTypeStr="int,number,real,float";
			  if (dataTypeStr.indexOf(fieldDataTypePropertyValue)!=-1)
			  {
			      if (Number(fieldValue) >  Number(fieldPropertyValue))
			      {
					  flagAndFocusSet(tableType,fieldName,fieldLabel,"505^",fieldPropertyValue,1);
				      return false;
			      }
			  }
			  var dataTypeStr="date";
			  if (dataTypeStr.indexOf(fieldDataTypePropertyValue)!=-1)
			  {
			      var compValue=compareDate(fieldValue,fieldPropertyValue);
			      if (compValue==1)
			      {
					  flagAndFocusSet(tableType,fieldName,fieldLabel,"505^",fieldPropertyValue,1);
				      return false;
			      }
			  }			  /*var dataTypeStr="char,varchar,varchar2";
			  if (dataTypeStr.indexOf(fieldDataTypePropertyValue)!=-1)
			  {
			      if (fieldValue >  fieldPropertyValue)
			      {
				showAlert(fieldLabel,"505^",fieldPropertyValue,1);
				return false;
			      }
			  }*/
			}
			if (fieldPropertyName=='isa_code_field' && fieldPropertyValue=="y") 
			{
			   if (! isCodeField(fieldValue))
			   {
				   flagAndFocusSet(tableType,fieldName,fieldLabel,"10^","",1);
			       return false;
			    }
			 }
			if(fieldPropertyName=='not_allowed_char')//&& localeName=='english')
			{
				//alert(fieldPropertyName);
			/*	var str=fieldPropertyValue;
				var str1=str;
				var str2="";
				var invalidcharstr="~!#&|<>^{}[]'";
				for(var strcnt=0;strcnt<str.length;strcnt++)
				{
				  var char1 = str1.substring(0,1);
				  if (invalidcharstr.indexOf(char1)==-1)
				  {
					str2=str2+char1;
				  }
				  str1=str1.replace(char1,'')
				}
				str2 = str2 + "~!#&|<>^{}[]'";
				if (!notAllowedChars(fieldValue, str2) )
				{
					  validFlag=1;
					  validFieldFlag=1;
					  
					  var instr="in";
						if(localeName!="english")
						{
						  str2=getDictLabels(instr)+" "+str2;
						  showAlert(fieldLabel,str2,"6^",1);
						}
						else
						{
							 showAlert(fieldLabel,"6^",str2,1);
						}
					  
					 
						if(tableType=="master")
						{
						   document.getElementById(fieldName).focus();
						}
					  return false;
				}*/
				var invalidcharstr="#&$";
				var str=fieldPropertyValue;
				//alert(fieldPropertyValue);
				var str1=str;
				var str2="";
				
				for(var strcnt=0;strcnt<str.length;strcnt++)
				{
				  var char1 = str1.substring(0,1);
				  if (invalidcharstr.indexOf(char1)==-1)
				  {
					str2=str2+char1;
				  }
				  str1=str1.replace(char1,'');
				}

				str2 = str2 +invalidcharstr;
							
				if (!notAllowedChars(fieldValue, str2) )
				{
					  validFlag=1;
					  validFieldFlag=1;
					  
					  var instr="in";
						if(localeName!="english")
						{
						  str2=getDictLabels(instr)+" "+str2;
						  flagAndFocusSet(tableType,fieldName,fieldLabel,str2,"6^",1);
						}
						else
						{
							flagAndFocusSet(tableType,fieldName,fieldLabel,"6^",str2,1);
						}
					  
					 
						if(tableType=="master")
						{
						   document.getElementById(fieldName).focus();
						}
					  return false;
				}
			}
			if (fieldPropertyName=='separate_validation_function')
			{
				var callfun = fieldPropertyValue;
				if(callfun.length > 1) 
				{
				//alert(callfun);
					//eval(callfun);
					if (isrealallowflg == 1)
					{
						flagAndFocusSet(tableType,fieldName,fieldLabel,"500^","",1);
						return false;
					}
				}
			}
			/*if(fieldPropertyName=='case_restriction')
			{
				var retval=true;
				if(fieldPropertyValue == "l")
				{
					if(! isLowerCase(fieldValue))
					{
						showAlert(fieldLabel,"2^","",1);
						return false;
					}
				}
				if(fieldPropertyValue == "u")
				{
					if(! isUpperCase(fieldValue))
					{
						showAlert(fieldLabel,"1^","",1);
						return false;
					}
				}
			}*/
		}
	    }
	   // window.status = "end of function validateField";
	    return true;
      }
}


//------------------------Used For Special Validation Function In XML -----------------------------------------------------------------

function isRealAllowed(uomfld,uomfld_gridobj,valfld,valfld_gridobj)
{
	var vn_uomfld = "";
	var vn_valfld = "";
	var uomfldobj = new Object();
	var valfldobj = new Object();

	var uomfldobj = uomfld_gridobj;
	var valfldobj = valfld_gridobj;

	if(uomfld_gridobj == "nill")
		vn_uomfld = document.getElementById(uomfld).value;
	else
		vn_uomfld = uomfldobj.cells(uomfldobj.getSelectedId(),getColumnNo(uomfldobj,uomfld)).getValue();
	
	if(valfld_gridobj == "nill")
		vn_valfld = document.getElementById(valfld).value;
	else
		vn_valfld = valfldobj.cells(valfldobj.getSelectedId(),getColumnNo(valfldobj,valfld)).getValue();
	
//	if(!isInteger(vn_valfld))
	if(!truncate_and_matchval(vn_valfld))
	{
		var baseurl=documentUrl;
		baseurl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";
		var jspName = "jsplib//Separate_Validation_Function.jsp";
	
		var url=baseurl+jspName+"?uom="+vn_uomfld+"&jspflg=IRA";

		if (window.XMLHttpRequest)
		{
			req = new XMLHttpRequest();
			req.onreadystatechange = UOMprocessReqChange;
			req.open("GET", url, false);
			req.send(null);
		}
		// branch for IE/Windows ActiveX version
		else 
		{
			req = new ActiveXObject("Microsoft.XMLHTTP");
			if (req)
			{
				req.onreadystatechange = UOMprocessReqChange;
				req.open("GET", url, false);
				req.send(null);
			}
		}  
	}
	else
		isrealallowflg = 0;
}

function UOMprocessReqChange()
{
	if (req.readyState == 4)
	{
		if (req.status == 200)
		{
			var resp = req.responseText;
			if(resp.indexOf("Exception")==-1)
			{
				var re=resp.split('#');
				isrealallowflg = 0;
				if(re[1].indexOf("nill")==-1)
				{
					if(re[1].indexOf("N")!=-1)
					{
						isrealallowflg = 1;
					}	
				}
			}
			else
			{
				alert("Exception Occured For Checking UOM");		
			}
									
		}
	}
}

//-----------------------------------------------------------------------------------------

function SetVal(CtrlFrm, fl, objOfTblNmLib)
{
       // window.status = "start of function SetVal";
	baseurl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	fl = baseurl+ "/config/tempxml/"+fl;
	var oldEntryUser="";
	var oldEntryDate ="";
	try
	{
	oldEntryUser = document.getElementById("entryby").value;
	oldEntryDate = document.getElementById("entrydate").value;
	//alert("oldEntryUser="+oldEntryUser+"  oldEntryDate="+oldEntryDate);
	}
	catch(e)
	{
	}

	if(objOfTblNmLib != null)
	{
			objOfTblNmLib.startFastOperations();
			objOfTblNmLib.clearAndLoad(fl,function()
								{
									afterXmlLoad(objOfTblNmLib);
									var tableName=objOfTblNmLib.getHeaderCol(objOfTblNmLib.getColumnCount()-1);
									mapFieldsAfterExe(tableName);
									afterExecuteQuery(tableName);
								},'xml');
			objOfTblNmLib.stopFastOperations();
	}
	else
    {
		loadXmlContent(fl);
		var colValArray=textFileContent.split('<column id="');
		for(var columnCount=1;columnCount<colValArray.length;columnCount++)
		{
			var columnName=colValArray[columnCount].split("</");
			if(columnName[0].indexOf('"/>')!=-1)
			{
				columnName=columnName[0].split('"/>');
			}
			else
			{
				columnName=columnName[0].split('">');
			}
			var fieldName=columnName[0].toLowerCase();
			//alert(" fieldName : "+fieldName);
			var fieldId=document.getElementById(fieldName);
			var fieldType=fieldId.type;
			fieldType=fieldType.toLowerCase();
			//alert(" fieldType : "+fieldType);
			var fieldValue="";
			if(columnName[1])
			{
				fieldValue=columnName[1];
				fieldValue=fieldValue.replace(/&lt;/g,"<");
				fieldValue=fieldValue.replace(/&gt;/g,">");
				fieldValue=fieldValue.replace(/&#13;/g,"\n");
				if(fieldValue=="null")
				{
					fieldValue="";
				}
			}
			//alert(" fieldName : "+fieldName+" fieldType : "+fieldType+" fieldValue : "+fieldValue);
			var tableName=getTableName(fieldName);
			var columnName=getPropertyValue(tableName,fieldName,'column_nm').toLowerCase();
			var pQuery=getPropertyValue(tableName,fieldName,'populateQuery');
			if(pQuery!="")
			{
				setPopulateValues(tableName,columnName);
				var mapField=getPropertyValue(tableName,fieldName,'mapToField').toLowerCase();
				if(isBlank(mapField))
				{
					fieldId.value=fieldValue;
				}
				if(fieldName==mapField)
				{
					var itemId=document.getElementById(fieldName);
					var itemValue="";
					for(var i=0;i<itemId.length;i++)
					{
						if(fieldType=="select-one")
						{
						  var itemValue=itemId.options[i].value;
						  if(fieldValue==itemValue)
						  {
							 itemId.options[i].selected=true;
						  }
						}
					}
					if(fieldType=="select-multiple")
					{
						var selectValue=setMultipleValues(fieldName,mapField);
					}
					if(fieldType=="select-multiple")
					{
						var selectValue=setMultipleValues(fieldName,mapField);
					}
				}
			}
			else
			{
				if (fieldType == "checkbox")
				{
					if (fieldValue == 'Y')
					{

						fieldId.checked = true;
					}
					else
					{
						fieldId.checked = false;
					}
				}
				else
				{
				   fieldId.value=fieldValue;
				}
			}
			try
			   {
				//alert(fieldName+"===="+fieldValue);
				if((fieldName.toUpperCase()).indexOf("ENTRYSTATUS")!=-1)
				{
					if(fieldValue=='A')
					{
						document.getElementById("dummyentrystatus").value='Authorised';
						document.getElementById("entrystatus").value='A';
						authChecking("S");
					}
					else if(fieldValue=='P')
					{
						document.getElementById("dummyentrystatus").value='Pending';
						document.getElementById("entrystatus").value='P';
					}
					else if(fieldValue=='R')
					{
						document.getElementById("dummyentrystatus").value='Rejected';
						document.getElementById("entrystatus").value='R';
					}
				}
				else if(fieldName.indexOf("ENTRYBY")!=-1)
				{
					document.getElementById("entryby").value=fieldValue;
				}
				else if(fieldName.indexOf("ENTRYDATE")!=-1)
				{
					document.getElementById("entrydate").value=fieldValue;
				}
				else if(fieldName.indexOf("AUTHBY")!=-1)
				{
					document.getElementById("authby").value=fieldValue;
				}
				else if(fieldName.indexOf("AUTHDATE")!=-1)
				{
					var oldVal = document.getElementById("authdate").value;
					document.getElementById("authdate").value=fieldValue;
				}
				}catch(e){}
			
		}//end of for loop
		
	}// end of master table else
   //window.status = "end of function SetVal";
}

function afterXmlLoad(gridObj)
{
	//window.status="in afterXmlLoad function table name ="+gridObj.getHeaderCol(gridObj.getColumnCount()-1)+" number of rows ="+gridObj.getRowsNum();
	try
	{
		var tableName=gridObj.getHeaderCol(gridObj.getColumnCount()-1);
		gridObj.clearSelection();
	}catch(e){}
}


function truncate_and_matchval(val)
{
	var indxval = val.indexOf(".");
	var newval = val;
	if(indxval != -1)
		newval = Number(val.substring(0,indxval));
	
	if((newval*1) == (val*1))
		return true;
	else
		return false;
}

/*	
	valstr  - concat with ~ for multiple values
	tbnm    - table name	
	fldName - field name
	jspName - jsp file name for execute query it should be compulsory "loadData.jsp"
	lovflg  - n
	
	In case of LOV it is
	
	valstr  - concat with ~ for multiple values
	tbnm    - Query For LOV	
	fldName - Name of LOV
	jspName - "loadData.jsp"
	lovflg  - y	

	In case of sequence it is
	
	valstr  - concat with ~ for multiple values
	tbnm    - Sequence id	
	fldName - "sequence"
	jspName - "loadData.jsp"
	lovflg  - s	

	In case of sequence before save it is
	
	valstr  - concat with ~ for multiple values
	tbnm    - Sequence id	
	fldName - "sequence"
	jspName - "loadData.jsp"
	lovflg  - su	
*/

function executeQuery(valstr,tbnm1,fldName,jspName,lovflg,module)	
{
        //window.status="start of function executeQuery";
	if(lovflg != 't')
		if((fldName == 'nill'))
		{
			authfld = 1;
		}
	
	baseurl=documentUrl;
	baseurl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";
//	alert(baseurl);

	frm=document.forms;
	res = null;
	glb_lov = lovflg;
//	alert(lovflg);
	if(lovflg == "y")
	{
		fname = fldName;
		fldName = "nill";
	}
	else if(lovflg == "t")
	{
		fname = 'tree';
	}
	else
	{
		
		if (module=="QUERY")
		{
			fname="../QUERY/"+document.getElementById("module_name").value+"/"+queryCode;
		}
		else if (module=="REPORT")
		{
			fname="../REPORT/"+document.getElementById("module_name").value+"/"+queryCode;
		}
		else if(module == null || module == '')
			fname=frm[0].id;
		else
			fname=module+"//"+frm[0].id;
			
	}
	tbnm = tbnm1;
	var fld = fldName;
//	url=baseurl+"loadData.jsp?cd="+valstr+"&fnm="+fname+"&tbnm="+tbnm+"&fldnm="+fld;

	var sessionid_val ="";
	try
	{
		sessionid_val = document.getElementById("sessionid").value; 
	}catch(e){}

	url=baseurl+jspName+"?cd="+valstr+"&fnm="+fname+"&tbnm="+tbnm+"&fldnm="+fld+"&lovflg="+lovflg+"&bsurl="+baseurl+"&sessionid="+sessionid_val;
	//alert("url="+url);
	if (window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = processReqChange;
		req.open("GET", url, false);
		req.send(null);
	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange = processReqChange;
			req.open("GET", url, false);
			req.send(null);
		}
	}
	
       // window.status="end of executeQuery function";
}

function processReqChange()
{
	// only if req shows "complete"
	//window.status= "start of function processReqChange with status ="+req.readyState;
	if (req.readyState == 4)
	{
		// only if "OK"
		if (req.status == 200)
		{
	 		var res = req.responseText;
			setWait();
//			alert(" processReqChange"+res);
			if(glb_lov == "y")
			{
				var tableName=getTableName(fieldObjectId);
				var lovalert=getPropertyValue(tableName,fieldObjectId,"lovalert");
				if(res.toUpperCase().indexOf("EXCEPTION")==-1)
				{
				  call_lov(res);
				}
				else
				{
					if(!isBlank(lovalert))
					{
						showAlert(lovalert,"","",1);
					}
					else
					{
					 	showAlert("3006^","","",1);
					}
				}
			}
			else
			{
			    try
			    {
				execute(res);
			    }
			    catch(e)
			    {
			      commonExecute(res);
			      try
			      {
			         doOnMyExecute(res);
			      }
			      catch(e){}
			    }
			}
		}
	}
    //window.status= "end of function processReqChange ";
    window.clearTimeout(mytimeout);
	//clearWait();;
    return true;
}


function show_lov()
{
        //window.status= "start of function show_lov ";
	    var curobj="";
        curobj=fieldObjectId;//getCurrentObj(event);          
        var tableName=getTableName(trim(curobj));
 	    var tableType=getPropertyValue(tableName,"",'type').toLowerCase();
//        if(curobj=="")
    if(tableType=="detail")
	{
		show_grid_lov();
	}
	else 
	{
		if(tableName!="")
		{
		  readlov(tableName,curobj);
		  gridentflg=0;
		}
	}
	//window.status= "end of function show_lov ";
}

function readlov(tbnm,fldnm)
{
        //window.status= "start of function readlov ="+fldnm;


//	lovquery="";
	var selectLovQuery="";
	fieldObjectId=fldnm;
	col_map_str = "";
	var tabNo = 0;
	var lovreqd=getPropertyValue(tbnm,fldnm,"lovreqd").toLowerCase();
	//alert("tbnm=="+tbnm+"==fldnm=="+fldnm+"==lovreqd=="+lovreqd);
	var lovname=getPropertyValue(tbnm,fldnm,"lovname");
   // alert("lovname="+lovname);
	if(lovreqd == "y" && lovname!="")
	{
		lovquery = getPropertyValue(tbnm,fldnm,"lovqry");
		 //alert("lovquery="+lovquery);
		col_map_str = getPropertyValue(tbnm,fldnm,"column_mapping");
	}
	else 
	{
		return;
     }
        // value string create if value get from run time then lovname concat with ~ field name
        // eg. lov1~fieldname1~fieldname2
	if(lovname.indexOf("~")!=-1)
	{
	  var fieldValStr=lovname.split("~");
	  lovname=fieldValStr[0];
	  valStr="";

	  for(var fldCnt=1;fldCnt<fieldValStr.length;fldCnt++)
	  {
	  
	    try
	    {
	      valStr=valStr+document.getElementById(fieldValStr[fldCnt]).value+"~";
	    }
	    catch(e)
	    {
	       try
	       {
	         var gridNo=getGridNo(tbnm);
	         var colVal= gridObjectArray[gridNo].cells(gridObjectArray[gridNo].getSelectedId(),getColumnNo(gridObjectArray[gridNo],fieldValStr[fldCnt])).getValue();
	         valStr=valStr+colVal+"~";
	       }
	       catch(e){valStr=valStr+"''";}
	    }
	  }
	}
	var lovfile = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	lovfile = lovfile+"/config/LOV/"+lovname+".xml";
	loadXmlContent(lovfile);
	var lovqueryArray=textFileContent.split(lovquery+'">');
	lovqueryArray=lovqueryArray[1].split("</lovquery>");
	lovqueryArray=lovqueryArray[0].split(">");
	var tagCnt=0;
	for(k=0;k<lovqueryArray.length-1;k++)
	{
		var nameOfTag=lovqueryArray[k].split("<");
		k++;
		var textOfNode=lovqueryArray[k].split("</");
		lov_bean[tagCnt]=textOfNode[0];
		tagCnt++;

	}
   try
	{
		key=extraReadLov(tbnm,fldnm,key);
	}
	catch(e){}	
     if(key==helpKeyOne)
     {
			var selectLovQuery=lov_bean[0];
		    var valStrArray="";
			try
			{
			  valStrArray=valStr.split("~");
			}catch(e){}
			for(var valCnt=1;valCnt<=valStrArray.length;valCnt++)
			{
			  while(selectLovQuery.indexOf("%"+valCnt)!=-1)
			  {
				  var valStrValue=valStrArray[valCnt-1];
				  if(trim(valStrValue).toLowerCase().indexOf('select ')!=0)
				  {
					 if(lovquery=="commonlov" || lovquery=="commondatelov")
					 {
						valStrValue=valStrArray[valCnt-1];
					 }
					 else
					 {
						valStrValue="'"+valStrArray[valCnt-1]+"'";
					 }
				  }
				  selectLovQuery=selectLovQuery.replace("%"+valCnt,valStrValue);
			  }
			}
			newExecuteQuery('dummy','nill',"jsplib/exeLoadData.jsp","y",moduleName,'detail',selectLovQuery);
	}
	else if (key==helpKeyTwo)
	{

		var selectLovQuery=lov_bean[0];
		var colhead="";
	  	colhead=lov_bean[1];
		var colwidth=lov_bean[2];
		var lovFind="";
		try
		{
		  var eventObj=fldnm;          
		  lovFind= document.getElementById(eventObj).value;
		}
		catch(e)
		{
		  lovFind = gridObj.cells(gridObj.getSelectedId(),gridObj.getSelectedCellIndex()).getValue();
		}

		var valStrArray="";
		try
		{
		  valStrArray=valStr.split("~");
		}catch(e){}
		for(var valCnt=1;valCnt<=valStrArray.length;valCnt++)
		{
			
		  while(selectLovQuery.indexOf("%"+valCnt)!=-1)
		  {
			  var valStrValue=valStrArray[valCnt-1];
			  if(trim(valStrValue).toLowerCase().indexOf('select ')!=0)
			  {
				valStrValue="'"+valStrArray[valCnt-1]+"'";
			  }
			  selectLovQuery=selectLovQuery.replace("%"+valCnt,valStrValue);
		  }
		}
//		alert(colhead+"------"+colwidth+"------"+lovFind);			
		callLovHelp(selectLovQuery,colhead,colwidth,lovFind);
	}
	//window.status= "end of function readlov";*/
}

function creatLovXml(module,formName)
{
        //window.status= "start of function creatLovXml";
	var jspName="jsplib//loadLov.jsp";
//	var jspName=module+'//jspservlet//'+formName+".jsp";
	var path=documentUrl;
	path = path.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";
	var path1=path.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	var sessionid="";
	try
	{
		sessionid = document.getElementById("sessionid").value; 
	}catch(e){}
        url=path+jspName+"?conn="+sessionid+"&path="+path+"&module="+module+"&formName="+formName+"&path1="+path1;
	if (window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = verifyLovXml;
		req.open("GET", url, false);
		req.send(null);
	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange = verifyLovXml;
			req.open("GET", url, false);
			req.send(null);
		}
	}  
	//window.status= "end of function creatLovXml";
}

function verifyLovXml() 
{ 
    // window.status= "start of function verifyLovXml";
	// 0 Object is not initialized 
	// 1 Loading object is loading data 
	// 2 Loaded object has loaded data 
	// 3 Data from object can be worked with 
	// 4 Object completely initialized 
     if (req.readyState == 4)
	{
	//alert(req.status);
		// only if "OK"
		if (req.status == 500)
		{
		       //window.status= "end of function verifyLovXml";
			var res = req.responseText;
			//alert(" verifyLovXml"+res);
	     }
	 }
    //window.status= "end of function verifyLovXml";
}

function call_lov(res)
{
	//window.status= "start of function call_lov";
//alert(res);
	var ret_ind = res.indexOf('#');
	if(ret_ind == -1)
	{


		showAlert("3006^","","",1);
	}
	else
	{
		var lnm = res.split('#');
		var filenm = lnm[1];
		if(filenm.length == 0)
		{
			showAlert("3006^","","",1);
		}
		else
		{
			var lov_array = new Object();
			if (((lov_bean[0]).indexOf('.xml')!=-1) || ((lov_bean[0]).indexOf('.XML')!=-1))
			{
			lov_array.filePath = '/config/LOV/';
			}
			else
			{
			lov_array.filePath = '/config/tempxml/';
			}
			lov_array.fileName = lnm[1];
			lov_array.colhead =lov_bean[1];
			lov_array.colwidth = lov_bean[2];

			lov_array.colalign = lov_bean[3];
			lov_array.qry = lovquery;
			//alert(lovquery);
			var okLabel="Ok";
	        var cancelLabel="Cancel";
	        var findLabel="Find";
			if(localeName!="english")
			{
	  			okLabel=getDictLabels('ok');
				//alert(okLabel);
				if(okLabel=="")
				{
					okLabel="Ok";
					
				}
	  			cancelLabel=getDictLabels('cancel');
				if(cancelLabel=="")
				{
					cancelLabel="Cancel";
				}
	  			findLabel=getDictLabels('find');
				if(findLabel=="")
				{
					findLabel="Find";
				}
		    }
			lov_array.okLabel = okLabel;
			lov_array.cancelLabel = cancelLabel;
			lov_array.findLabel = findLabel;
			lov_array.alt_bean = alt_bean;
			lov_array.dictLabelArray = dictLabelArray;
			
			lov_array.localeName = localeName;
			//lov_array.colsort = lov_bean[4];
			try
			{
			  var eventObj=fieldObjectId;//getCurrentObj(event);          
			  lov_array.find = document.getElementById(eventObj).value;
			}
			catch(e)
			{
			  lov_array.find = gridObj.cells(gridObj.getSelectedId(),gridObj.getSelectedCellIndex()).getValue();
			}
			var lovfile = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
// this statement using for show grid 			
			lovfile = lovfile+"/jsplib/lov.jsp"; 
// this statement using for show text items for each column
//			lovfile = lovfile+"/jsplib/helpXmlRecord.jsp";
			var retval = window.showModalDialog(lovfile,lov_array,"dialogHeight:400px; dialogWidth:400px;dialogTop:10; dialogLeft:10; edge:Sunken; center:yes; resizable:yes; dialogStatus:yes; scroll:yes;");
//			var retval = window.open(lovfile,lov_array,"dialogHeight:350px; dialogWidth:350px;dialogTop:10; dialogLeft:10; edge:Sunken; center:yes; resizable:yes; dialogStatus:yes; scroll:yes;model=yes;");
			
// this statement using for list items for each column
//			lovfile = lovfile+"/jsplib/helpXmlListRecord.jsp";
//			var retval = window.showModalDialog(lovfile,lov_array,"dialogHeight:200px; dialogWidth:400px; dialogTop:10; dialogLeft:10; edge:Sunken; center:yes; resizable:yes; dialogStatus:yes; scroll:yes;");

			if(retval == null)			
			{
				var retvalstr = null;
			}
			else
			{//alert(retval.retstr);
				var retvalstr = retval.retstr;
			}
			if(retvalstr != null)
			{
				var col_array = col_map_str.split(","); 
				var val_array = retvalstr.split("#"); 
				if(gridentflg == 1 && col_array!="")
				{
					var grid_col_str = "";
					var grid_array = "";
					for(gt=0;gt<col_array.length;gt++)
					{
					       // window.status= "in function call_lov and gt="+gt;
						for(gt1=0;gt1<gridcol_array.length;gt1++)
						{
						        //window.status= "in function call_lov and gt1="+gt1;
							if(trim(gridcol_array[gt1]) == trim(col_array[gt]))
							{
								grid_col_str = grid_col_str + ","+gt1;
								break;
							}
						}
					}
					grid_col_str = grid_col_str.substring(1,grid_col_str.length);
					grid_array = grid_col_str.split(","); 
					for(al=0;al<col_array.length;al++)
					{
					  //window.status= "in function call_lov and al="+al;
//alert(glob_row+"===="+lov_grid_obj+"==="+val_array[al]+"==="+grid_array[al]);					
						
						try
						{
							if (val_array[al]=='null')
							{
								val_array[al]="";
							}
							lov_grid_obj.cells(glob_row,grid_array[al]).setValue(val_array[al]);
							if(al == 0)
							{
								cellval = val_array[al];
							}
						   lov_grid_obj.editor.edit();
						}
						catch(e){}
//						grd_cl_flg = 1; 
//                        if(Number(frameworkVersion)>0)
                         {
						  grd_cl_flg = 0; 
						 }
					}
				}
				else
				{
					for(al=0;al<col_array.length;al++)
					{
					        //window.status= "in function call_lov and al="+al;
						try
						{
							var fld_obj = document.getElementById(col_array[al]);
							if(fld_obj.type == "checkbox")
								fld_obj.checked = true;

							fld_obj.value = val_array[al];				
						}
						catch(e){}
					}
				}
			}
		}
	}
	key="";
	validFieldFlag=0;
	//window.status= "end of function call_lov";
}

function keyListener(key)
{
	
	ret_keyval = 0;
	errorMessage="";
	showLovFlag=false;
	var keyval ="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
	
	if(key=='ENTER')
	{
		var fieldType="";
		try
		{
			//fieldType=document.getElementById(fieldObjectId).type;
		}catch(e){}
		//alert("fieldType "+fieldType);
		//if(fieldType!="textarea")
		{
			//alert("In TAB");
			key='TAB';
		}
	}
	//alert("key "+key);
	try
	{
		var eventObj="";
		if(frameworkVersion==0)
		{
		  eventObj=getCurrentObj(event);          
		}
		else
		{
		  eventObj=fieldObjectId;          
		}
		//alert(eventObj);
		curobj = document.getElementById(eventObj);
		if (!curobj.readOnly)
		{
			curE=curobj.id;
//			window.status=keyval.indexOf(key)+"==="+keyval+"=="+frameworkVersion;
			if (keyval.indexOf(key)!=-1 && keyval !="" && frameworkVersion==0)
			{
			        var tableName=getTableName(curE);
			        var propertyValue=getPropertyValue(tableName,curE,"case_restriction").toLowerCase();
					if(propertyValue=='u' || propertyValue=='l' || propertyValue=='t')
					{
			          var propertyNo=getPropertyValue(tableName,curE,"case_restriction");
				      propertySetting(curE,propertyNo,propertyValue);
					}
			}
			showLovFlag=true;
		}
	
	}
	catch(e)
	{
		curobj=fieldObjectId;
		showLovFlag=true;
		//alert(fieldObjectId+"   "+showLovFlag);
	}
	
	if((key == helpKeyOne || key == helpKeyTwo) && showLovFlag)
	{
		ret_keyval = 1;
		var eventObj=fieldObjectId;//getCurrentObj(event);          
		
		valStr=myKeyListener(eventObj,key);
		show_lov();
	}
	if(key == "F8" && showLovFlag)
	{
		setHyperLink();
	}
	if(key == "TAB")
	{
		
		var eventObj=fieldObjectId;//getCurrentObj(event);          
		var tableName=getTableName(eventObj);
		var gridObject=getGridObject(tableName);
		var tableType=getPropertyValue(tableName,'','type').toLowerCase();
		if(tableType=='detail' && Number(frameworkVersion)>0)
		{
			gridObject=getGridObject(tableName);
   		    gridObj=gridObject;
		   var strValue=doOnMyKeyListener(key);
		   valStr=myKeyListener(eventObj,key);
		}
		
	}
   try
	{
		
		key = extraMyKeyListener(fieldObjectId,key);
	}
	catch(e){}	
	//window.status="end keyListener key value ="+key+"=="+fieldObjectId+"==="+showLovFlag;
	return key;
	
}

function getEvent(eventObj)
{
	if(window.event != null) 
	{
		eventObj=window.event;
	}
	else
	{
		eventObj=window.event;
	
	}
	return eventObj;
}

function getCurrentObj(e)
{
	e = getEvent(e);
	var src =  e.srcElement || e.target;
//	alert(src.id);
	return src.id;
}

function getcurfld(cobj)
{
	curobj = cobj.id;
}

var noOfTbls = 0;
var noOfFlds=0;
var fields=0;
var tables=0;
function propertySetting(curE,propertyNo,propertyValue)
{
       //window.status="start of function propertySetting curE value ="+curE;
       	var propertyStr = propertyValue.toUpperCase();
        var valueString="";
	try
	 {
		valueString=document.getElementById(curE).value;
	 }
	 catch(e)
	 {
	        selRowId=gridObj.getSelectedId();
	        selCellIndex=getColumnNo(gridObj,curE);
		valueString=gridObj.cells(selRowId,selCellIndex).getValue();
	 }
	if (propertyStr =='L')
	{
	   valueString=valueString.toLowerCase();
	}
	else if (propertyStr =='U')
	{
	   valueString=valueString.toUpperCase();
	}
	else if (propertyStr =='T')
	{
	   valueString=toTitleCase(valueString);
	}
	try
	 {
		document.getElementById(curE).value=valueString;
	 }
	 catch(e)
	 {
	        selRowId=gridObj.getSelectedId();
	        selCellIndex=getColumnNo(gridObj,curE);
		gridObj.cells(selRowId,selCellIndex).setValue(valueString);
		cellval=valueString;
	 }
	return;
}

function show_grid_lov(gridobj)
{

       // window.status= "start of function show_grid_lov";
	if(gridentflg == 1)
	{
        var gridNo=getGridNo(trim(glob_tab));
		var grid_col = grid_bean[""+gridNo+"*"+gridNo+"*"+gridNo];
		gridcol_array = grid_col.split(",");
		//alert(glob_tab+"==="+gridcol_array+"--grid array");
		readlov(glob_tab,gridcol_array[glob_col]);
	}
	//window.status= "end of function show_grid_lov";
}


function returnToMenu()
{
	//alert("in return to menu");
    var new_url ="";
    validFlag = 0;
	validFieldFlag=1;
    fieldObject=document.getElementById("Return");
	var moduleUrl = documentUrl;
//	if(showAlert("10049^","","",2))
   	{
		  window.clearTimeout(mytimeout);
		  if(!windowNM)
		  {
			new_url = moduleUrl.substring(0,moduleUrl.indexOf(projectName)+projectNameLength);
			new_url = new_url+"/menu/"+moduleName.toLowerCase()+"_menu.jsp";
			// alert(new_url);
			location.replace(new_url);
		  }
	}
}

function returnfromsave(jspnm)
{
//	var windowNM = window.dialogArguments;
	if(jspnm != 'NULL')
	{
	   location.replace(jspnm);
	}
	else
	{
		window.close();
	}
}

function setFormTitle(frmTitle)
{
	//alert();
       // window.status="start of function setFormTitle";
   
	var windowNM = window.dialogArguments;
	//alert("entryby="+(document.getElementById("entryby").value);
	var new_url = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	new_url = new_url+"/jsplib/login.jsp";
	if(isBlank(document.getElementById("entryby").value))
	{
		alert("You Have Not Logged In / Session Has Ended.");
   		location.replace(new_url);
   	}
	else if(new_url==documentUrl)
	{
		return true;
	}
   	else
	{
		new_url = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
		var moduleUrl = documentUrl;
	  	try
	  	{
	    	   document.getElementById("module_name").value=moduleName;
	  	}catch(e){}
		new_url = new_url+"/menu/"+moduleName.toLowerCase()+"_menu.jsp";
		var selectQry="select df_get_authStr('"+document.getElementById("entryby").value+"',"+"'"+formObject.id+".jsp') from dual";
		newExecuteQuery('program_mst_gen','prgh_daybgnreqd',"jsplib/exeLoadData.jsp","n",moduleName,'master',selectQry);
		document.getElementById("authstr").value=getResultData;
		//alert("authstr "+getResultData);
		if(isBlank(getResultData))
		{
			showAlert("10030^","","",1);
			location.replace(new_url);
		}
		var progNmAuthStr = document.getElementById("authstr").value;
		var flag =0;
		if(authChecking("L"))
		{
			try
			{
				try
				{
					dayBeginReqd();
				}catch(e){}
				progNmAuthStr=progNmAuthStr.split("~");
				var frmTitle=progNmAuthStr[1];
				flag=1;
				if(localeName!="english")
				{
					frmTitle=localeTitleArray[0].split("$"+formObject.name+"`");
					frmTitle=frmTitle[0].split("`");
					//alert("frmTitle : "+frmTitle);
					frmTitle=frmTitle[1];
				}
				formObject.frm_name.value=frmTitle;
			}
			catch(e){}
		}
		else
		{
			location.replace(new_url);
			return false;
		}
		if(windowNM != null)
		{
			formObject.Reset.disabled = true;
		}
		gridButtonVisible(false);
	}
    newsession();
    return true;
	//window.status="end of function setFormTitle";
}

function newsession()
{

   baseurl=documentUrl;
   var path = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
   url=baseurl+"jsplib/connectionsession.jsp?baseurl="+path;
}
function doOnEnter(rowId,cellInd)
{
	event.keyCode = 9; 
	//return true;
}
function onSelectStateChanged(id)
{
 try
 {
	 var colTypeStr=getColTypeStr(gridObj);
 	 gridObj.setColTypes(colTypeStr);  
 }
 catch(e)
 {
 }
  return true;
}

function validate_grid(gridobj,rowno,colno,colnm,colval)
{
        //window.status= "start function validate_grid";
	var status ="";
	gridObj=gridobj;
	ongrd = 1;
	fieldLabel = gridobj.getHeaderCol(colno);
    validFieldFlag=0;
    status=preValidation(gridobj,rowno,colno,colnm,colval);
	if (status)
	{
	//	ongrd = 0;
	   // cellval=colval;

		status=validate(colnm,colval);
		//alert(status);
		ongrd = 0;
		// window.status= " status="+status+"colnm="+colnm+"colval="+colval+"=="+validFieldFlag+"=="+grd_cl_flg+"=="+key;
		 if(status)
		 {
			validFieldFlag=0;
		    status=extra_cell_validation(gridobj,rowno,colno,colnm,colval);
		    var colTypeStr=getColTypeStr(gridobj);
		    if(colTypeStr!="")
		    {
		       gridobj.setColTypes(colTypeStr);
		    }
		 }
		 //window.status= "end function validate_grid";
		 return(status);
	}
	//window.status= "end function validate_grid";
	return true;
}

function validate_grid_insave(gridobj,rowno,colno,colnm,colval,currowno)
{
       // window.status= "start function validate_grid_insave";
	var saveStatus;
	ongrd = 1;
	gridObj=gridobj;
	fieldLabel = gridobj.getHeaderCol(colno);
	saveStatus = true;
	var rowIndex=gridobj.getRowIndex(currowno);
	//alert(rowIndex+"==="+currowno);
	if (saveStatus && gridobj.getColType(colno)!='ro')
	{
		ongrd = 0;
		saveStatus=validate(colnm,colval);
		 if(saveStatus)
		 {
			 try
			 {
			 	saveStatus=extra_cell_validation_insave(gridobj,rowno,colno,colnm,colval,currowno);
			 }
			 catch(e)
			 {
			        if(frameworkVersion!=0)
			        {
			 	       saveStatus=extra_cell_validation(gridobj,rowno,colno,colnm,colval,currowno);
			 	    }
			 	   else
			 	   {
			 	  //window.status= "end function validate_grid_insave";
			 	     return true;
			 	  }
			 }
		 }
		return(saveStatus);
	}
	//window.status= "end function validate_grid_insave";
	return true;
}


function total_grid_validate(save_grd_obj,grid_bean_str)
{
	//window.status = "start of function total_grid_validate";
	var sv_flg =0;
	var grd_ary = grid_bean_str;
	var grd_fld_ary = grd_ary.split(",");
	save_grd_obj.editor=null;
	var tableNo=0;
	var tableNumber=0;
	var tableName=grd_fld_ary[save_grd_obj.getColumnCount()-1];
	var tableNumber=getTableNo(tableName);
	for(var isv=0;isv<save_grd_obj.getRowsNum();isv++)
	{	
		var rowId = save_grd_obj.getRowId(isv);
		save_grd_obj.selectRow(save_grd_obj.getRowIndex(rowId),true);
		var lst_colval = trim(save_grd_obj.cells(rowId,save_grd_obj.getColumnCount()-1).getValue());
		var gridInsertArray=insertArray_1[tableNumber].toLowerCase();
		var gridUpdateArray=updateArray_1[tableNumber].toLowerCase();
		var gridDeleteArray=deleteArray_1[tableNumber].toLowerCase();
		var colidL="";
		var updateFlag=0;

		var insertFlag=0;
		var deleteFlag=0;
		if(isBlank(lst_colval))
		{
			lst_colval="0";
		}
		var rowIdStr=rowId+"~U~";
//		if(lst_colval.indexOf("0")==0 ||  lst_colval.indexOf(rowIdStr)!=-1)
		{
			for(jsv=0;jsv<save_grd_obj.getColumnCount()-2;jsv++)
			{	
				var colid = grd_fld_ary[jsv];
				colidL=colid.toLowerCase();
				var columnType=save_grd_obj.getColType(jsv);
				var columnTypeStr='tree';
				window.status = "in function total_grid_validate of Validating Grid..........."+colid+"...."+isv;

				
				if (columnTypeStr.indexOf(columnType)==-1 )
				{
					var grd_cellval = save_grd_obj.cells(rowId,jsv).getValue();
					var fieldValue=grd_cellval;
					//alert(colid+"=="+fieldValue+"="+rowId);
					
					var fieldType=getPropertyValue(tableName,colid,"datatype").toLowerCase();
					var required=getPropertyValue(tableName,colid,"required").toLowerCase();
					var columnName=getPropertyValue(tableName,colid,"column_nm").toLowerCase();
					format_mask=getPropertyValue(tableName,colid,"format_mask").toLowerCase();
					if(columnType=='ch')
					{
						if(fieldValue=='1')
						{
							fieldValue='Y';
						}

						else if(fieldValue=='0')
						{
							fieldValue='N';
						}
					}
					if(save_grd_obj.getColWidth(jsv)!=0 && required=="y")	
					{
						if(grd_cellval=="")
						{
							
						
							var promtIdValue=getPropertyValue(tableName,colid,"prompt_id");
							var fieldLabel=getLabel(promtIdValue);
							showAlert(fieldLabel,"8^","",1);
							//save_grd_obj.selectCell(rowId,jsv,false,true,true);
							valgrd=false;
							//var valgrd = validate_grid_insave(save_grd_obj,rowId,jsv,colid,grd_cellval,isv);
							if(!valgrd)
							{
								sv_flg = 1;
								break;
							}
						}
						else
						{
							valgrd=false;
							var valgrd = validate_grid_insave(save_grd_obj,rowId,jsv,colid,grd_cellval,isv);
							if(!valgrd)
							{
								sv_flg = 1;
								break;
							}
	
						}
					}
					fieldValue=create_valid_str(fieldType,fieldValue);
					if(lst_colval==0)
					{
						while(gridInsertArray.indexOf("%"+colidL+" ")!=-1)
						{
							var abc=gridInsertArray;
							if(columnName!="")
							{
							   abc=abc.replace("%"+columnName+" ","%"+colidL+" ");
							}
							gridInsertArray=abc.replace("%"+colidL+" ",fieldValue+" ");
						}
						insertFlag=1;
					}
					else
					{
						while(gridUpdateArray.indexOf("%"+colidL+" ")!=-1)
						{
							var abc=gridUpdateArray;
							if(columnName!="")
							{
							   abc=abc.replace("%"+columnName+" ","%"+colidL+" ");
							}
							
							gridUpdateArray=abc.replace("%"+colidL+" ",fieldValue+" ");
						}
						while(gridUpdateArray.indexOf("=null")!=-1)
						{
							gridUpdateArray=gridUpdateArray.replace("=null"," is null ");
						}
	
						updateFlag=1
					}
					//alert(required);
				}
				if(sv_flg == 1)
				{
					break;
				}
		   }
		}
		if(insertFlag==1)
		{
			document.getElementById("hid_all_str").value=document.getElementById("hid_all_str").value+gridInsertArray+"###";
		}
		else if(updateFlag==1)
		{
			document.getElementById("hid_all_str").value=document.getElementById("hid_all_str").value+gridUpdateArray+"###";
		}
		else if(lst_colval.indexOf("-1")!=-1)
		{
			deleteFlag=1;
			gridDeleteArray=mapValues(gridDeleteArray);
			document.getElementById("hid_all_str").value=document.getElementById("hid_all_str").value+gridDeleteArray+"###";
		}
		//alert(sv_flg+"==="+insertFlag+"==="+updateFlag+"==="+deleteFlag+"==="+document.getElementById("hid_all_str").value);
	}
	//window.status = "end of function total_grid_validate";
	if(sv_flg == 1)
	{
		return false;
	}
	else
	{
		return true;
	}
}

function copyFromValueAtAddRow(gridObj)
{
	//window.status = "start of function copyFromValueAtAddRow";
	var rowId=gridObj.getRowsNum();
	var rowIndex = gridObj.getRowIndex(rowId);
	var tableNo=0;
	while(bean[""+tableNo])
	{
		if (bean[tableNo]==gridObj.getHeaderCol(gridObj.getColumnCount ()-2))
		{
			break;
		}
		tableNo=tableNo+1;
	}
	for(var colNo=0;colNo<(gridObj.getColumnCount())-1;colNo++)
	{	
		var propertyValue=getPropertyValue(bean[""+tableNo],bean[""+tableNo+"*"+colNo],"copy_value_from");
//		alert(bean[""+tableNo]+"===="+bean[""+tableNo+"*"+colNo]+"===="+propertyValue);
		//window.status = "start of function copyFromValueAtAddRow==tableName="+bean[""+tableNo]+"==fieldName="+bean[""+tableNo+"*"+colNo];
		var getValue="";
		if(propertyValue!="")
		{
			try
			{	
			   getValue=document.getElementById(propertyValue).value;
			}
			catch(e)
			{
			 try
			 {
			   var tableName=getTableName(propertyValue);
			   var gridNo=getGridNo(tableName);
			   var columnNo=getColumnNo(gridObjectArray[gridNo],propertyValue)
			   var selectIndex = gridObjectArray[gridNo].getSelectedId();
			   getValue=gridObjectArray[gridNo].cells(selectIndex,columnNo).getValue();
			 }catch(e){}
			}
			 gridObj.cells(rowId,colNo).setValue(getValue);			
		}		
	}
	//window.status = "End of function copyFromValueAtAddRow";
	return ;
}

function copyFromValueHeader(tblNm)
{
	//window.status = "Start of function copyFromValueHeader";
	var tableNo=0;
	var fldCnt=0;
	var valueStr;
	while(bean[""+tableNo])
	{
		//window.status = "Start of function copyFromValueHeader==tableName="+tblNm;
		if (bean[""+tableNo]==tblNm)
		{
			break;
		}
		tableNo++;
	}
	while(bean[""+tableNo+"*"+fldCnt])
	{
//alert("tableName="+tblNm+"==fieldName="+bean[""+tableNo+"*"+fldCnt]);
		//window.status = "Start of function copyFromValueHeader==tableName="+tblNm+"==fieldName="+bean[""+tableNo+"*"+fldCnt];
		try
		{
		        var propertyValue=getPropertyValue(bean[""+tableNo],bean[""+tableNo+"*"+fldCnt],"copy_value_from");
		        if(propertyValue!="")
		        {
			valueStr=document.getElementById(propertyValue).value; 
//alert(bean[""+tableNo]+"=="+bean[""+tableNo+"*"+fldCnt]+"==propertyValue=="+propertyValue+"=="+valueStr);
			document.getElementById(bean[""+tableNo+"*"+fldCnt]).value=valueStr;
			}
		}
		catch(e){}
		fldCnt++;
	}
	//window.status = "End of function copyFromValueHeader";
	return;
}

function validateUrl(fieldValue)
{
	if(fieldValue.indexOf('.')==0)
	{
		showAlert("519^","","",1);
		return false;
	}
	if(fieldValue.length == 0)
		return true;
	if(fieldValue.indexOf('.')==-1)
	{
	 	showAlert("513^","","",1);
		return false;
	}
	if(fieldValue.indexOf(' ')!=-1)
	{
		showAlert("516^","","",1);
		return false;
	}
	if(fieldValue.indexOf('@')>-1)
	{
		showAlert("514^","","",1);
		return false;
	}
	return true;
}

function validateEmail(fieldValue)
{
	var i=1;
	var cnt=0;
	var l=fieldValue.length;
	var fieldValueArray_1=fieldValue.split("@");
	var len=fieldValueArray_1[0].length;
	if(fieldValueArray_1.length==2 && fieldValueArray_1[0].charAt(0)!='.' && fieldValueArray_1[0].charAt(len-1)!='.' && fieldValue.indexOf(' ')==-1)
	{
		var fieldValueArray_2=fieldValueArray_1[1].split(".");
		if(fieldValueArray_2.length==2 || fieldValueArray_2.length==3)
		{
			if(fieldValueArray_1[0].length>0  && fieldValueArray_2[0].length>0 && fieldValueArray_2[1].length>0)
			{
				return true;
			}
		}
	}
	showAlert("10082^","","",1);
	return false;
} 

function oldvalidateEmail(fieldValue)
{
	var i=1;
	var cnt=0;
	var l=fieldValue.length;
	if(fieldValue.indexOf('.')==0)
	{
		showAlert("518^","","",1);
		return false;
	}
	if(fieldValue.length == 0)
	{
		
		return true;
	}
	if(fieldValue.indexOf('.')==-1)
	{
	 	showAlert("512^","","",1);
		return false;
	}
	else
	{
		if(fieldValue.indexOf(' ')!=-1)
		{
			showAlert("515^","","",1);
			return false;
		}
		if(fieldValue.substring(0,1)=='@')
		{
			showAlert("509^","","",1);
			return false;
		}
		else 
		{
			for(;i<l;i++)
				if(fieldValue.charAt(i)=='@')
					cnt++;
			if(cnt==0)
			{
				showAlert("510^","","",1);
				return false;
			}
			else
				if(cnt>1)
				{
					showAlert("511^","","",1);
					return false;
				}
		}
	}	
	return true;
} 

function create_hidden_fields(xmlFile)
{
       //window.status="start of function create_hidden_fields ";
	var nogrd = 0;
	noseq = 0;
	var all_mst_str = "";
	var all_seq_str = "";
	var all_tlr_str = "";
	var flg1 = 0;
	var seqflg = 0;
	var flg2 = 0;
	var tb_type ="";
	var insrt_str = "";

	insrt_str = "hid_all_str";
	var newobj = document.getElementById("hidden_tab").insertRow(-1);
	var objCell = newobj.insertCell(-1);
	objCell.innerHTML = "<input name="+insrt_str+" type='hidden' id="+insrt_str+" >";      	

	insrt_str = "hid_saveall_str";
	var newobj = document.getElementById("hidden_tab").insertRow(-1);
	var objCell = newobj.insertCell(-1);
	objCell.innerHTML = "<input name="+insrt_str+" type='hidden' id="+insrt_str+" >";   	
	for(var tab=0;tab<bean.length;tab++)
	{ 
	        var tableName=bean[""+tab];

       		//window.status="start of function create_hidden_fields ==="+tableName;
	        var tb_type=trim(getPropertyValue(tableName,"","type").toLowerCase());

	        var fld=0;
		if(tb_type == "master")
		{
			insrt_str = "hid_"+tableName;
			all_mst_str = all_mst_str + "," + insrt_str;

			var newobj = document.getElementById("hidden_tab").insertRow(-1);
			var objCell = newobj.insertCell(-1);
			objCell.innerHTML = "<input name="+insrt_str+" type='hidden' id="+insrt_str+" >";      	
			flg1 = 1;
		}
		while(bean[""+tab+"*"+fld])
		{
		        var fieldName=bean[""+tab+"*"+fld];
       			//window.status="start of function create_hidden_fields ==tableName="+tableName+"==fieldName="+fieldName;
		        var save_reqd=trim(getPropertyValue(tableName,fieldName,"save_required").toLowerCase());
			if(save_reqd == "y")
			{
				var fldname = "hid_"+fieldName;
				var newobj = document.getElementById("hidden_tab").insertRow(-1);
				var objCell = newobj.insertCell(-1);
				objCell.innerHTML = "<input name="+fldname+" type='hidden' id="+fldname+" >";      	
			}
			fld++;
		}
	}
	if(flg1 == 1)
	{
		all_mst_str = all_mst_str.substring(1,all_mst_str.length);
	}
	while(seq_bean[noseq])
	{
		
		var new_seq_str = "hid_seq_"+seq_bean[noseq];
		all_seq_str = all_seq_str + "," + new_seq_str;
		var newobj = document.getElementById("hidden_tab").insertRow(-1);
		var objCell = newobj.insertCell(-1);
		objCell.innerHTML = "<input name="+new_seq_str+" type='hidden' id="+new_seq_str+" >";      	
		seqflg = 1;
		noseq++;
	}
	if(grid_bean[nogrd]=="`")
	{
	   grid_bean[nogrd]="";
	}
	while(grid_bean[nogrd])
	{
		var grd_ary = grid_bean[nogrd+"*"+nogrd].split(",");
		var grd_col_ary = grid_bean[nogrd+"*"+nogrd+"*"+nogrd].split(",");
		var grd_data_str = "";
		var grd_prop_str = "";
		var grd_col_ind_dtstr = "";
		var grd_pk_key_str = "";
		var grd_pk_prop_str = "";
		var grd_pk_ind_str = "";
		var columnName="";
		var tableName=trim(grd_ary[grd_ary.length-2]);
	        if(frameworkVersion==0)
	        {
			gridObjectArray[nogrd]=document.getElementById(grid_bean[nogrd]);				          
	        }
		for(var gca=0;gca<grd_col_ary.length-2;gca++)
		{
			dflg = 0;
			var tab=getTableNo(tableName);
			//for(var tab=0;tab<bean.length;tab++)
			{
      				//window.status="start of function create_hidden_fields ==tableName="+bean[""+tab]+"==fieldName="+fieldName;
				var fld=getFieldNo(tableName,grd_col_ary[gca]);
				//alert(fld+"==tableName=="+tableName+"==grd_col_ary[gca]=="+grd_col_ary[gca]);
				//while(bean[""+tab+"*"+fld])
				{	
				        var fieldName=trim(bean[""+tab+"*"+fld]);
      					//window.status="start of function create_hidden_fields ==tableName="+tableName+"==fieldName="+fieldName;
				        columnName=trim(getPropertyValue(tableName,fieldName,"column_nm").toLowerCase());
				        if(columnName=="" || frameworkVersion==0)
					{
					   columnName=grd_col_ary[gca];
					}
					//if(fieldName.toLowerCase() == trim(grd_col_ary[gca].toLowerCase()))
					{
						var save_reqd=trim(getPropertyValue(tableName,fieldName,"save_required").toLowerCase());
						//alert(save_reqd+"==tableName=="+tableName+"==fieldName=="+fieldName);
						if(save_reqd == "y")
						{		
							grd_data_str = grd_data_str + "," + fieldName;
							var dataTypeValue=getPropertyValue(tableName,fieldName,"datatype").toUpperCase();
							grd_prop_str = grd_prop_str + "," + dataTypeValue; 
							grd_col_ind_dtstr = grd_col_ind_dtstr + "," + gca;
							// get table level primary_key_list property value
							var primaryKeyFieldList=getPropertyValue(tableName,"","primary_key_fields").toLowerCase();
							// field level primary_key propery value if primary key field value y
							var primaryKeyValue=getPropertyValue(tableName,fieldName,"primary_key").toLowerCase();
							if (primaryKeyFieldList!="")
							{
							   if(primaryKeyFieldList.indexOf(trim(columnName.toLowerCase()))!=-1)
							   {
							      primaryKeyValue="y";
							   }
							   else
							   {
							      primaryKeyValue="n";
							   }
							}
							if(trim(primaryKeyValue) == "y")
							{
								grd_pk_key_str = grd_pk_key_str + "," + columnName;
								grd_pk_prop_str = grd_pk_prop_str + "," + dataTypeValue; 
								grd_pk_ind_str = grd_pk_ind_str + "," + gca;



							}
							//dflg = 1;
							//break;
						}
					}
					fld++;
				}
				//if(dflg == 1)
				//	break;
			}
		}
		grd_data_str = grd_data_str.substring(1,grd_data_str.length);
		grd_col_ind_dtstr = grd_col_ind_dtstr.substring(1,grd_col_ind_dtstr.length);
		grd_prop_str = grd_prop_str.substring(1,grd_prop_str.length);
		grd_pk_key_str = grd_pk_key_str.substring(1,grd_pk_key_str.length);
		grd_pk_ind_str = grd_pk_ind_str.substring(1,grd_pk_ind_str.length);
		grd_pk_prop_str = grd_pk_prop_str.substring(1,grd_pk_prop_str.length);
		grd_data_str = grd_data_str + ">" + grd_prop_str + "$" + grd_pk_key_str + "|" + grd_pk_ind_str + "~" + grd_pk_prop_str + "#" + grd_col_ind_dtstr;
		var grd_fld = "hid_"+grd_ary[grd_ary.length-2];
		all_tlr_str = all_tlr_str + "," + grd_fld;
		var newobj = document.getElementById("hidden_tab").insertRow(-1);
		var objCell = newobj.insertCell(-1);
		objCell.innerHTML = "<input name="+grd_fld+" type='hidden' id="+grd_fld+" >";
		
		document.getElementById(grd_fld).value = grd_data_str;
		nogrd++;
		flg2 = 1;
	}
	if(flg2 == 1)
		all_tlr_str = all_tlr_str.substring(1,all_tlr_str.length);
	all_str = all_mst_str + all_seq_str + "#" + all_tlr_str;
	document.getElementById("hid_all_str").value = all_str;
	//window.status="end of function create_hidden_fields ";
}

function create_valid_str(data_prop,data_val)
{
	data_prop=data_prop.toUpperCase();
	if(data_val == "")
		data_val = null;
	else
	{
		if(data_prop == "DATE")
		{
		  /* if (data_val.length<=5)
		   {
			data_val =data_val+"/2008";
		   }*/
//		   data_val = "to_char(to_date(\'"+ data_val +"\',\'dd/mm/yyyy\'))";
		   data_val = "to_date(\'"+ data_val +"\',\'"+format_mask+"\')";
		   
		 }
		else if((data_prop == "VARCHAR2")||(data_prop == "VARCHAR")||(data_prop == "CHAR"))
		{
			while(data_val.indexOf("'")!=-1)
			{
				data_val=data_val.replace("'","`");
			}
			while(data_val.indexOf("`")!=-1)
			{
				data_val=data_val.replace("`","''");
			}
			data_val = "\'" + data_val + "\'";
		}
		else
		{
		    var dataTypeInt='NUMBER,REAL,FLOAT,INT';
		    if (dataTypeInt.indexOf(data_prop)!=-1)
		    {
			while(data_val.indexOf(",")!=-1)
			{
			   data_val=data_val.replace(",","");
		        }
		   }
		   if(Number(data_val)==data_val)
		      data_val = data_val;
		   else
		      data_val = 'null';
		   
		}
	}
	return data_val;
}

function generate_sequence(seqname,seqval)
{
	var seq_newno = 0,newseq_flg =0 ;
	while(seq_bean[seq_newno])
	{
		if(seq_bean[seq_newno] == seqname)
		{
			newseq_flg =1;
			break;
		}
		seq_newno = seq_newno + 1;
	}
	if(newseq_flg == 1)
	{
		seq_bean[seq_newno+'*'+seq_newno+'*'+seq_newno] = "";
		seq_bean[seq_newno+'*'+seq_newno+'*'+seq_newno] = seqval;
	}
}

function saveSuccess()
{  
        //window.status="start function saveSuccess" ;

	saveFile =documentUrl.substring(0,documentUrl.indexOf(projectName)+projectNameLength)+"/config/tempxml/";
	saveFile=saveFile+document.getElementById("hid_saveall_str").value;
//	alert("  in saveSuccess function saveFile :"+saveFile);
	textFileContent="";
	loadXmlContent(saveFile);
	var success = saveSuccessStr;//document.getElementById("hid_saveall_str").value;
//	alert(" in saveSuccess function success : "+success);
	success=success.split("$");
	saveSuccessStr=success[0];
	if (saveSuccessStr=='N')
	{
		errmsg="Error - "+errmsg+"Other Details View ErrorLog In File -"+saveFile;
		showAlert("1512^",errmsg,"",1);

	}	
     //window.status="end function saveSuccess";
//	alert("  in saveSuccess function  success[0] : "+success[0]);
    return saveSuccessStr;
}

/*		
	Delete_Row,Insert_Before,First,Privious,Next,Last 
	PASS true TO MAKE VISIBLE TRUE
	AND false TO MAKE VISIBLE FALSE
*/

function gridButtonVisible(torf)
{
try
{
	var trueFalse;
	if(torf)
	{
		trueFalse = '';
	}
	else
	{

		trueFalse = 'none';
	}
	// var selrowid=gridObject.getSelectedId();
	 //alert(selrowid);
	 /*if(selrowid!='')
	 {
		formObject.Delete_Row.style.display = '';
	 }
	 else
	 {
		formObject.Delete_Row.style.display = 'none';
	 }*/
	// formObject.Delete_Row.style.display = trueFalse;

	//formObject.First.style.display = trueFalse;

	//formObject.Previous.style.display = trueFalse;

	//formObject.Next.style.display = trueFalse;

	//formObject.Last.style.display = trueFalse;

//	formObject.Show_Tree.style.display = trueFalse;   

//	formObject.Run_Report.style.display = trueFalse;
}catch(e){}
return true;
}

function resetForm_fun()
{
	window.clearTimeout(mytimeout);
	location.replace(documentUrl);
}


//Delete selected row
function deleteRow_fun()
{
	var selrowid="";
	
	 try 
	 {
	   var selrowid=gridObject.getSelectedId();
	 }catch(e){}
	 if(selrowid!="" && showAlert("3502^","","",2))
	 {
			 var nocol = gridObject.getColumnCount();
			 var tableName=gridObject.getHeaderCol(nocol-1);
			 var deleteValidateQuery=getPropertyValue(tableName,"","deleteValidateQuery");
			 if(deleteValidateQuery!="")
			 {
				 //alert(validateRecord(tableName,deleteValidateQuery));
				 if(validateRecord(tableName,deleteValidateQuery))
				 {
		            deleteRow(gridObject);
				 }
				 else
				 {
					showAlert("30^","","",1);
				 }
			 }
			 gridObject.clearSelection();
			 try
			 {
			 	document.getElementById("Save").focus();
				document.getElementById('Save').select();
			 }
			 catch(e){}
			 //formObject.Delete_Row.style.display = 'none';
			 try
			 {
             	document.selection.empty();
			 }catch(e){}
			/* var rowNo=gridObj.getRowsNum()-1;
			 for(;rowNo>=0;rowNo--)
			 {
				  var colNo = gridObj.getColumnCount()-1;
				  var lastVal=gridObj.cells(gridObj.getRowId(rowNo),colNo).getValue();
				  if(lastVal.indexOf("-1")==-1)
				  {
					  gridObj.selectRow(rowNo,false);
					  var colTypeStr=getColTypeStr(gridObj);
					  gridObj.setColTypes(colTypeStr);
					  //var firstDisplayCol=getFirstDisplayCol(gridObj);
					  //gridObj.selectCell(rowNo,firstDisplayCol,false,false,true);			
					  break;
				  }
			 }*/
			 
  	 }
	//
}

//Insert a row before the selected one
function insertBefore_fun()
{
	if (gridObj!=null)
	{
		insertBeforeRow(gridObj);
	}
//	copyFromValueAtAddRow(gridObj);
}

//Go to the first row
function firstRow_fun()
{
	if (gridObj!=null)
	{
		goToFirstRow(gridObj);
	}
}

//Go to the previous row
function previousRow_fun()
{
	if (gridObj!=null)
	{
		goToPreviousRow(gridObj);
	}
}

//Go to the next row
function nextRow_fun()
{
	if (gridObj!=null)
	{
		goToNextRow(gridObj);
	}
}

//Go to the last row
function lastRow_fun()
{
	if (gridObj!=null)
	{
		goToLastRow(gridObj);
	}
 }
function deleteXml(xmlFile)
{
	var filepPath=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"/config/tempxml/";
	for(var i=0;i<xmlFile.length;i++)
	{
		var fileName = filepPath + xmlFile[i];
//		alert(fileName);
		try
		{

			var myActiveXObject = new ActiveXObject("Scripting.FileSystemObject");
			var ext = myActiveXObject.FileExists(fileName);
			if(ext)		
			{
				var file = myActiveXObject.GetFile(fileName);
				file.Delete();
				
			}
		}
		catch(e)
		{//alert(e);
		}
	}
}

function showTree()
{
//alert("treeValueStr = "+treeValueStr+"-----------"+treeQuery);
	if(treeValueStr!="")
	{
		var jspFileName=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"/jsplib/commonTree.jsp";
		var treeArray = new Object();
		treeArray.fileName = "tree.xml";
		treeArray.treeValueStr = treeValueStr;
	        treeArray.treeQuery = treeQuery;
		var retval = window.showModalDialog(jspFileName,treeArray,"dialogHeight:31; dialogWidth: 27; dialogTop: 10; dialogLeft: 10; edge: Sunken; center: Yes; resizable: No; status: No; scroll:Yes;");

	}
	else
	{
		alert("Insufficient Data For Generating Tree");
	}
}

function navigateFirstItem(firstObj)
{
	  try
	  {
		window.document.focus();

		document.selection.empty();
	  }catch(e){}
	  try
	  {
		  document.getElementById(bean[0+"*"+0]).select();
		  document.getElementById(bean[0+"*"+0]).focus();
	  }
	  catch(e)
	  {
			var columnName=bean[0+"*"+0];
			var tableName=bean[0];
			var tbTyp=getPropertyValue(tableName,"","type");
		   if(tbTyp=="detail")
		   {
			var gridObject=getGridObject(bean[0]);
			gridObject.selectRow(0,true);
			var rowId=gridObject.getSelectedId();
			var rowIndex=gridObject.getRowIndex(rowId);
			var colTypeStr=getColTypeStr(gridObject);
			var firstDisplayCol=getFirstDisplayCol(gridObject);
			gridObject.setColTypes(colTypeStr);

			gridObject.selectCell(rowIndex,firstDisplayCol,false,false,true);
		   }
	  }
}

function copyFromValueAtSave(gridObj)
{
       //window.status="start function copyFromValueAtSave";

	//alert(gridObj.getHeaderCol(gridObj.getColumnCount()-1)+" NUM OF ROWS: "+gridObj.getRowsNum());
	if(gridObj.getRowsNum()>0)
	{
		var totrowId=gridObj.getRowsNum();
		var tableNo=0;
		while(bean[""+tableNo])
		{
		       // window.status="in function copyFromValueAtSave tableNo="+tableNo;
			if (bean[tableNo]==gridObj.getHeaderCol(gridObj.getColumnCount ()-2))
			{
				break;
			}
			tableNo=tableNo+1;
		}

		for(rowId=0;rowId<totrowId;rowId++)
		{
			//window.status="in function copyFromValueAtSave rowId="+rowId;
			var newcelval = gridObj.cells(gridObj.getRowId(rowId),(gridObj.getColumnCount())-1).getValue();
			for(var colNo=0;colNo<(gridObj.getColumnCount())-1;colNo++)
			{	
			        //window.status="in function copyFromValueAtSave colNo="+colNo;
				try
				{	
				  var propertyValue=getPropertyValue(bean[tableNo],bean[""+tableNo+"*"+colNo],"copy_value_from");
				  var getValue="";
				  if(propertyValue!="")
				  {
				     getValue=document.getElementById(propertyValue).value;
				     gridObj.cells(gridObj.getRowId(rowId),colNo).setValue(getValue);
				  }
				}
				catch(e){}
			}
		}
	}
       //window.status="end function copyFromValueAtSave";
}

function copyFromValueAtUpdate(gridObj,rowno)
{
        //window.status="start function copyFromValueAtUpdate";
	if(gridObj.getRowsNum()>0)
	{
		var totrowId=gridObj.getRowsNum();
		var tableNo=0;
		while(bean[""+tableNo])
		{
		        //window.status="in function copyFromValueAtUpdate and tableNo="+tableNo;
			if (bean[tableNo]==gridObj.getHeaderCol(gridObj.getColumnCount ()-2))
			{
				break;
			}
			tableNo=tableNo+1;
		}

		for(var colNo=0;colNo<(gridObj.getColumnCount())-1;colNo++)
		{	
		        //window.status="in function copyFromValueAtUpdate and colNo="+colNo;
			try
			{	
			        var propertyValue=getPropertyValue(bean[""+tableNo],bean[""+tableNo+"*"+colNo],"copy_value_from");
				var getValue="";
				if(propertyValue!="")
				{
				  getValue=document.getElementById(propertyValue).value;
				  gridObj.cells(gridObj.getRowId(rowno),colNo).setValue(getValue);
				}
			}
			catch(e){}
		}
	}
}


function checkxml_beforeload(grdName)
{
	dtmlXMLLoaderObject.prototype.getXMLTopNode=function(tagName)
	{
		if(this.xmlDoc.responseXML)
		{
			var temp=this.xmlDoc.responseXML.getElementsByTagName(tagName);
			var z=temp[0];
		}
		else
			var z=this.xmlDoc.documentElement;

		if(z)
		{
			this._retry=false;
			return z;
		}

		if((_isIE)&&(!this._retry))
		{
			var xmlString=this.xmlDoc.responseText;
			this._retry=true;
			this.xmlDoc = new ActiveXObject("Microsoft.XMLDOM");
			this.xmlDoc.async=false;
			this.xmlDoc.loadXML(xmlString);

			return this.getXMLTopNode(tagName);
		}
		alert("Error While Fetching Grid Data For Table-"+grdName);
		return document.createElement("DIV");
	}
}

function getColumnNm(gridObj,colNo)
{
   //window.status="start function getColumnNm";
   var grdNo =0
   while(grdNo<gridObj.getColumnCount())
   {
           //window.status="start function getColumnNm and grdNo="+grdNo;
	   if(gridObj.getHeaderCol(gridObj.getColumnCount()-1)==grid_bean[grdNo])
	   {
	   	break;
	   }

	  grdNo++;
   }
   var grdColNm = grid_bean[grdNo+"*"+grdNo+"*"+grdNo];
   grdColNm = grdColNm.split(",");
   grdColNm = grdColNm[colNo];
   //window.status="end function getColumnNm";
   return grdColNm;
}

function getColumnNo(gridObj,colNm)
{
	//alert("gridObj"+gridObj);
  // window.status="start function getColumnNo";
   var grdNo =0;
   var colNo=0;
   while(true)
   {
	  // alert(gridObj.getHeaderCol(gridObj.getColumnCount()-1)+'='+grid_bean[grdNo]);
	  //window.status="in function getColumnNo and grdNo="+grdNo+"==="+grid_bean[grdNo]+"==="+gridObj.getHeaderCol(gridObj.getColumnCount()-1);
	   if(gridObj.getHeaderCol(gridObj.getColumnCount()-1)==grid_bean[grdNo])
	   	break;
	  grdNo++;
   }
   //alert(grid_bean[grdNo]+"---"+grdNo+"--"+grid_bean[grdNo+"*"+grdNo+"*"+grdNo]);
   var grdColNm = grid_bean[grdNo+"*"+grdNo+"*"+grdNo];
   var grdColNm1 = grdColNm.split(",");
   for(colNo=0;colNo<grdColNm1.length;colNo++)
   {
          //window.status="in function getColumnNo and colNo="+colNo;
	  var grdColNm2 = grdColNm1[colNo];
	 // alert("MY COLNAME "+colNm+"--"+grdColNm2);
	   	if (trim(colNm)==trim(grdColNm2))
      	{
			//alert(colNm+"--"+colNo);
      	break;
      	}
     }
	 //alert("colNo"+colNo);
     //window.status="end function getColumnNo";
     return colNo;
}

function RunReport_fun()
{
	   
		var runReport_array = new Object();
		runReport_array.fromyear = fromyear;
		runReport_array.fromno = fromno;
		runReport_array.toyear = toyear;
		runReport_array.tono = tono;

		var runReportFile = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	
		runReportFile = runReportFile+"/REPORT/callReportParameter.jsp";
		

		var retval = window.showModalDialog(runReportFile,runReport_array,"dialogHeight: 29; dialogWidth: 61; edge: Sunken; center: Yes; resizable: No; status: No; scroll:No;");
}

function createPdforExcle(rpt_type)
{
	
	try
	{
		try
		{
		   extraOnRunReport();
		}
		catch(e)
		{
		}
		var baseurl=document.URL;
		var runReportFile = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
		runReportFile = runReportFile+"/REPORT/callReport.jsp";
      	var parameterString="?formObjectName="+formObject.name+"&rptType="+rpt_type;
		//alert(parameterString);
		var elementCnt=0;
		while(bean[0+"*"+elementCnt])
		{
			try
			{
				var fieldName=bean[0+"*"+elementCnt];
				strVal=document.getElementById(fieldName).value;
				parameterString=parameterString+"&"+fieldName+"="+encodeURIComponent(strVal);
			}
			catch(e){}
			elementCnt++;
			
		}
		runReportFile=runReportFile+parameterString;
//		alert(runReportFile);
		callAjax(runReportFile);

//		var retval = window.showModalDialog(runReportFile+parameterString,runReport_array,"dialogHeight: 29; dialogWidth: 61; edge: Sunken; center: Yes; resizable: No; status: No; scroll:No;");
	}
	catch(e)
	{
	}
}

function writetostatus(input)
{
    window.status=input;
    return true;
}


window.onerror=stoperror;
function stoperror(message,url,linenumber)
{
	//alert(url+"==="+message+"===="+linenumber);
	errorMessage="";
	if(message!="")
	{
	  errorMessage="JavaScript error: " + message + " on line " + linenumber;// + " for " + url;
	  if(errorLineNumber!="1")
	  {
		  writetostatus(errorMessage);
          //alert(errorMessage);
	  }
	  errorLineNumber="0";
	}
	return true;
}

function generateReport(reportCode,jspName,module)	
{
	//alert(reportCode+"---"+jspName+"---"+module);
	baseurl=document.URL;
	baseurl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";

	frm=document.forms;
	res = null;
	
	if(module == null)
			name=frm[0].id;
		else
			fname=module+"//"+frm[0].id;
				
//	var val=obj.value;
	//tbnm = tbnm1;
	//var fld = fldName;
//	url=baseurl+"loadData.jsp?cd="+valstr+"&fnm="+fname+"&tbnm="+tbnm+"&fldnm="+fld;
	url=baseurl+jspName+"?reportCode="+reportCode+"&bsurl="+baseurl;
	//alert("url --"+url);
	if (window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = processReportReqChange;
		req.open("GET", url, false);
		req.send(null);

	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange = processReportReqChange;
			req.open("GET", url, false);
			req.send(null);
		}
	}  
}

function processReportReqChange()
{
	//alert("in ajax "+req.readyState);
	// only if req shows "complete"
	if (req.readyState == 4)
	{
		// only if "OK"
		//alert("req.status "+req.status);
		if (req.status == 200)
		{
			var res = req.responseText;
			//alert("res--"+res);
			if(res.indexOf("Exception")==-1)
			{
				alert("response of report builder="+res);
			}
			else
			{
				alert("Exception is occured");		
			}
									
		}
	}
}
function generateQry(qryCode,QorR,jspName,module)	
{
	//window.status="start function generateQry";
	baseurl=document.URL;
	baseurl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";
	frm=document.forms;
	res = null;
	if(module == null)
		name=frm[0].id;
	else
		fname=module+"//"+frm[0].id;
	url=baseurl+jspName+"?qCode="+qryCode+"&qrFlag="+QorR+"&bsurl="+baseurl+"&module="+module;
	//alert("geN url --"+url);
	if (window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = processQryReqChange;
		req.open("GET", url, false);
		req.send(null);
	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange = processQryReqChange;
			req.open("GET", url, false);
			req.send(null);
		}
	}  
	//window.status="end function generateQry";
}
function processQryReqChange()
{
	//window.status="start function processQryReqChange";
	//alert("in ajax processQryReqChange"+req.readyState);
	// only if req shows "complete"
	if (req.readyState == 4)
	{
		//alert("req.status "+req.status);
		if (req.status == 200)
		{
			var res = req.responseText;
			//alert("res--"+res);
			if(res.indexOf("Exception")==-1)
			{
				var re=res.split('#');
				showAlert(re[1],"10067^","",1);
			}
			else
			{
				alert("Exception is occured");		
			}
									
		}
	}
	//window.status="end function processQryReqChange";
}



function showLinkQry(valtopass,forq)
{
	//window.status="start function showLinkQry";
	var  fileName = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	var val_module_name=document.getElementById("module_name").value;
	var linkQryDataArray = new Object();
	if (forq=='Q')
	{
		fileName = fileName+"/GEN/jspservlet/query_report_form_gen_frm.jsp?param=Q&module="+val_module_name;
		linkQryDataArray.qrdf_linkedqry = document.getElementById("qrdf_linkedqry").value;
	}
	else if (forq=='F')
	{
		fileName = fileName+"/"+val_module_name+"/jspservlet/"+document.getElementById("qrdf_linkedqry").value+".jsp";
	}
	linkQryDataArray.parameterValue = valtopass;
	var retval = window.showModalDialog(fileName,linkQryDataArray,"dialogHeight:60; dialogWidth: 65; dialogTop: 0; dialogLeft: 0; edge: Sunken; center: Yes; resizable: Yes; status: No; scroll:Yes;");
	//window.status="end function showLinkQry";
}

function setHyperLink()
{
	//window.status="start function setHyperLink";
	curobj=fieldObjectId;
	var tableName=getTableName(fieldObjectId);
	var tableType=getPropertyValue(tableName,'','type').toLowerCase();
	if(tableType=='detail')
	{
		show_grid_fmask();
	}
	else 
	{
		var gtab = "";
		var gtabflg = 0;
		gridentflg=0;
		for(tab=0;tab<bean.length;tab++)
		{
			//window.status="in function setHyperLink and tab="+tab;
			var nofld = 0;
			while(bean[""+tab+"*"+nofld])
			{
				nofld++;
			}
			
			for(fld=0;fld<nofld;fld++)
			{	
			        //window.status="in function setHyperLink and fld="+fld;
				if(bean[""+tab+"*"+fld] == trim(curobj))
				{
					gtabflg = 1;
					gtab = bean[""+tab];
					break;
				}
			}
			if(gtabflg == 1)
				break;
		}
		//alert(gtab+"---"+curobj);
		if(gtabflg == 1)
			readxml_fmask(gtab,curobj);
	}
	//window.status="end function setHyperLink";
}

function readxml_fmask(tbnm,fldnm)
{
	//window.status="start function readxml_fmask";
	var fflg = 0;
	fmaskcol_map_str = "";
	var tabNo = 0;
	while(bean[""+tabNo])
	{
		tabNo++;
	}
	for(tab=0;tab<tabNo;tab++)
	{
		//window.status="in function readxml_fmask tab="+tab;
		if(bean[""+tab] == tbnm)
		{
			var nofld = 0;
			while(bean[""+tab+"*"+nofld])
			{
				nofld++;
			}

			for(fld=0;fld<nofld;fld++)
			{	
			        //window.status="in function readxml_fmask fld="+fld;
				if(bean[""+tab+"*"+fld] == trim(fldnm))

				{
					var fmaskval = getPropertyValue(bean[""+tab],bean[""+tab+"*"+fld],"format_mask");
					if(fmaskval.indexOf("H~") != -1)
					{
						var fmaskcol = fmaskval.split("~");
						fmaskcol_map_str = fmaskcol[1];
						fflg = 1;
						break;
					}
					else 
						return;
				}
			}

		}
		if(fflg == 1)
			break;
	}
	if(fflg == 1)
		call_fmasklink();
	//window.status="end function readxml_fmask";
}

function show_grid_fmask()
{
	//window.status="start function show_grid_fmask";
         
	if(gridentflg == 1)
	{
		var grid_col = "";
		for(gcf=0;gcf<grid_bean.length;gcf++)
		{
			if(trim(grid_bean[""+gcf]) == trim(glob_grid))
			{
				grid_col = grid_bean[""+gcf+"*"+gcf+"*"+gcf];
				break;
			}
		}
		gridcol_array = grid_col.split(",");
		readxml_fmask(glob_tab,gridcol_array[glob_col]);
	}
	//window.status="end function show_grid_fmask";
}

function call_fmasklink()
{
	//window.status="start function call_fmasklink";
	var baseurl=document.URL;
	var fmaskfile = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	fmaskfile = fmaskfile+"/jsplib/create_hyperlink.jsp";

	baseurl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";
	var fmaskdata = new Object();
	fmaskdata.ValueStr = baseurl;
	var retval = window.showModalDialog(fmaskfile,fmaskdata,"dialogHeight:10; dialogWidth: 40; dialogTop: 200; dialogLeft: 180; edge: Sunken; center: Yes; resizable: No; status: No; scroll:Yes;");
	if(retval == null)			
	{
		var retvalstr = null;
	}
	else
		var retvalstr = retval.retstr;

	if(retvalstr != null)
	{
		var col_array = fmaskcol_map_str.split(","); 
		var val_array = retvalstr.split(","); 
		if(gridentflg == 1 && col_array!="")
		{
			var grid_col_str = "";
			var grid_array = "";
			for(gt=0;gt<col_array.length;gt++)
			{
				for(gt1=0;gt1<gridcol_array.length;gt1++)
				{
					if(trim(gridcol_array[gt1]) == trim(col_array[gt]))
					{
						grid_col_str = grid_col_str + ","+gt1;
						break;
					}
				}
			}
			grid_col_str = grid_col_str.substring(1,grid_col_str.length);
			grid_array = grid_col_str.split(","); 
			for(al=0;al<col_array.length;al++)
			{					
				//window.status="in function call_fmasklink and al="+al;
				if(al == 0)
					cellval = val_array[al];
				lov_grid_obj.cells(glob_row,grid_array[al]).setValue(val_array[al]);
				lov_grid_obj.editor.edit();
				grd_cl_flg = 0; 
			}
		}
		else
		{
			for(al=0;al<col_array.length;al++)
			{
			        //window.status="in function call_fmasklink and al="+al;
				try
				{
					var fld_obj = document.getElementById(col_array[al]);
					if(fld_obj.type == "checkbox")
						fld_obj.checked = true;

					fld_obj.value = val_array[al];				
				}
				catch(e){}
			}
		}
	}
	//window.status="start function call_fmasklink";
}

function openlinkeddoc(openlinkeddocval)
{
        //window.status="start function openlinkeddoc";
	if(openlinkeddocval != "")
	{

		var ffile = openlinkeddocval.substring(openlinkeddocval.indexOf(projectName)+projectNameLength,openlinkeddocval.length);
		file_exists_flg = 0;
		if(ffile.indexOf("Documents")!=-1)
		{
			check_file_exists(ffile);
			if(file_exists_flg)
				window.open(openlinkeddocval);
			else
				alert("Document Not Found ");
		}	
		else
			alert("Document Not Found ");
	}
	else
		alert("Document Not Found ");
	
	//window.status="end function openlinkeddoc";
}

function check_file_exists(linkval)

{
	//window.status="start function check_file_exists";
	var baseurl=document.URL;
	baseurl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//jsplib//check_file_exists.jsp";
	var url=baseurl+"?filenm="+linkval;
	if (window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = fileprocessReqChange;
		req.open("GET", url, false);
		req.send(null);
	}
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange = fileprocessReqChange;
			req.open("GET", url, false);
			req.send(null);
		}
	}  
	//window.status="end function check_file_exists";
}

function fileprocessReqChange()
{
	//window.status="start function fileprocessReqChange";
	if (req.readyState == 4)
	{
		if (req.status == 200)

		{
			var res = req.responseText;
			file_exists_flg = 0;	
			if(res.indexOf("Exception") == -1)
			{
				if(res.indexOf("#Y") != -1)
					file_exists_flg = 1;	
				else
					file_exists_flg = 0;	
			}
		}
	}
	//window.status="end function fileprocessReqChange";
}

function copyValueAtEnd(grdobj)
{
	//window.status="start function copyValueAtEnd";
	var fromrowid=grdobj.getSelectedId();
	if (fromrowid)
	{
		addOneRow(grdobj,"","I");
		var torowid=grdobj.getSelectedId();
		grdobj.copyRowContent(fromrowid,torowid);
		var colNo = grdobj.getColumnCount()-1;
		grdobj.cells(grdobj.getSelectedId(),colNo).setValue(0);
	}
	//window.status="end function copyValueAtEnd";
}
function call_ajax(proc)
{
	//window.status="start function call_ajax";
	progress();
	var baseurl=document.URL;
	baseurl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";
	//var url=baseurl+"/AFI/jspservlet/Revjrposting.jsp?flag="+"IDB"+"&vchtype="+document.getElementById("actn_vchtype").value+"&idbflag="+idbflag+"&addremflag="+addremflag;
	var url=baseurl+"/jsplib/callAllProc.jsp?proc="+proc;
	//alert('>>>'+url);
	if(window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = processReqChange_post;
		req.open("GET", url, false);
		req.send(null);
	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange = processReqChange_post;
			req.open("GET", url, false);
			req.send(null);
		}
	}
	//window.status="end function call_ajax";
}
function processReqChange_post()
{
	//window.status="start function processReqChange_post";
	// only if req shows "complete"
	if (req.readyState == 4)
	{
		// only if "OK"
		if (req.status == 200)
		{
			var res = req.responseText;
			getResultData=res;
//			alert('res'+res);
			if(res.indexOf("Success")==-1)
			{
				procfailed=1;
			}
			else
				procfailed=0;
		}
	}
	//window.status="end function processReqChange_post";
}

function Click()
{
  
  for(var i=1000;i>=0;i--)
  { 
    //window.status=i+" seconds remaining";
    if(i==0)
    {
      //window.status="";
    }
  }
}

function getFieldNo(tableName,fieldName)
{
	//window.status="start function getFieldNo";
        var tabNo=0
	while(bean[""+tabNo])
	{
		if(bean[""+tabNo]==tableName)
		 {
			  break;
		 }
		 tabNo++;
	}
	var fldNo=0;
	while(bean[""+tabNo+"*"+fldNo])
	{
	        //window.status="in function getFieldNo and fldNo="+fldNo;
		if(bean[""+tabNo+'*'+fldNo] == fieldName)
		{
			return fldNo;
		}
		fldNo++;
	}
	return null;
	//window.status="end function getFieldNo";
}

// return field name of given database column name means column_nm property value
function getFieldName(tableName,columnName) 
{
  //window.status="start function getFieldName";
  var tableNo=getTableNo(tableName); 
  var fieldNo=0; 
  while(bean[tableNo+"*"+fieldNo]) 
  {

      //window.status="in function getFieldName and fieldNo="+fieldNo;
      var fieldName =trim(bean[tableNo+"*"+fieldNo]);
      var propertyValue=trim(getPropertyValue(tableName,fieldName,"column_nm").toLowerCase());
      if(propertyValue==trim(columnName.toLowerCase()))
      {
         return fieldName;
      }
      fieldNo++;
  }
  //window.status="end function getFieldName";
  return null; 
}



// set initial_value propety setting 
function setInitialValue(tableName,fieldName)
{
   try
   {
		var initialValue=getPropertyValue(tableName,fieldName,'initial_value');
		if(initialValue!="")
		{
			  try
			  {
				 initialValue=document.getElementById(initialValue).value;
			  }
			  catch(e){}
			  document.getElementById(fieldName).value=initialValue;
		}
   }
   catch(e)
   {}	
   return true;
}

// set initial_value propety setting 
function setInitialValueStr(tableName)
{
   var tableNo=getTableNo(tableName);
   var fieldNo=0;
   var gridObject=getGridObject(tableName);
   var initialValueStr="";
   while(bean[tableNo+"*"+fieldNo])
   {
	   var fieldName=bean[tableNo+"*"+fieldNo];
	   var initialValue=getPropertyValue(tableName,fieldName,'initial_value');
	   try
	   {
			if(initialValue!="")
			{
				  try
				  {
					 initialValue=document.getElementById(initialValue).value;
				  }
				  catch(e){}
	   			  gridObject.cells(gridObject.getSelectedId(),fieldNo).setValue(initialValue);
				  if(fieldNo==gridObject.cell._cellIndex)
				  {
					  cellval=initialValue;
				  }
			}
	   }catch(e){}	
	   fieldNo++;
   }
   return true;
}

// set enabled property setting
function setEnabled(tableName,fieldName,valueStr)
{
    var tableType=getPropertyValue(tableName,'','type').toLowerCase();
	if(tableType=='master')
	{
		if(valueStr.toUpperCase()=='Y')
		{
			try
			{
			  document.getElementById(fieldName).disabled=false;
			}
			catch(e){}
		}
		else if(valueStr.toUpperCase()=='N')
		{
			try
			{
			  document.getElementById(fieldName).disabled=true;
			}
			catch(e){}
		}
	}
	else (tableType=='detail')
	{
	   if(valueStr=='N')
	   {
		   setPropertyValue(tableName,fieldName,'column_type','ro');
	   }
	   else if(valueStr=='Y')
	   {
		   setPropertyValue(tableName,fieldName,'column_type',getPropertyValue(tableName,fieldName,'column_type'));
	   }
	}
	return true;
}

// set visible property setting
function setVisible(tableName,fieldName,valueStr)
{
    var tableType=getPropertyValue(tableName,'','type').toLowerCase();
	if(tableType=='master')
	{
		if(valueStr.toUpperCase()=='Y')
		{
			try
			{
			  document.getElementById(fieldName).style.display="";
			}
			catch(e){}
		}
		else if(valueStr.toUpperCase()=='N')
		{
			try
			{
			  document.getElementById(fieldName).style.display="none";
			}
			catch(e){}
		}
	}
	else (tableType=='detail')
	{
	   if(valueStr=='N')
	   {
		   setPropertyValue(tableName,fieldName,'display_width',0);
	   }
	   else if(valueStr=='Y')
	   {
		   setPropertyValue(tableName,fieldName,'display_width',getPropertyValue(tableName,fieldName,'display_width'));
	   }
	}
	return true;
}
// return form level property value
function getFormPropertyValue(propertyName) 
{
  //window.status="start function getFormPropertyValue";
  var propertyNo=0;
  var proertValue="";
  while(formPropertyArray[""+propertyNo])
  {
	  
    //window.status="in function getFormPropertyValue and propertyNo="+propertyNo;
    if(trim(formPropertyArray[""+propertyNo].toLowerCase())==trim(propertyName.toLowerCase()))
    {
      propertyValue=formPropertyValueArray[""+propertyNo];
      if(propertyValue=="`" || propertyValue=="`")
      {
          propertyValue="";
      }  
      return propertyValue;
    }
    propertyNo++;
  }
  //window.status="end function getFormPropertyValue";
  return null;
}

// set form level property value
function setFormPropertyValue(propertyName,propertyValue) 
{
  //window.status="start function setFormPropertyValue";
  var propertyNo=0;
  while(formPropertyArray[""+propertyNo])
  {
    //window.status="in function setFormPropertyValue and propertyNo="+propertyNo;
    if(trim(formPropertyArray[""+propertyNo].toLowerCase())==trim(propertyName.toLowerCase()))
    {
      formPropertyValueArray[""+propertyNo]=propertyValue;
    }

    propertyNo++;
  }
  //window.status="end function setFormPropertyValue";
  return null;
}

// return given field name exist in which table
function getTableName(fieldName)
{
  //window.status="start function getTableName";
  var tableNo=0;
  var tableName=null;
  while(bean[""+tableNo])
  {
    var fieldNo=0;
    while(bean[""+tableNo+'*'+fieldNo])
    {
        //window.status="in function getTableName and fieldNo="+fieldNo;
 	if(bean[""+tableNo+'*'+fieldNo].toLowerCase() == fieldName.toLowerCase())
	{
		tableName=bean[""+tableNo];

		tableName=trim(tableName);
		break;
	}
	fieldNo++;
     }
     if(tableName)
     {
       break;
     }
     tableNo++;
  }
  //window.status="end function getTableName";
  return tableName;
}

// return table number of given table name in xml
function getTableNo(tableName)
{
//  window.status="start function getTableNo";

try
{
    var tableNo=0
    while(bean[""+tableNo]) // while run total number of table times
    {
      if(bean[""+tableNo].toLowerCase()==tableName.toLowerCase()) 
	   {
  		return tableNo; 
	   }
	 tableNo++;
    }
  }catch(e){}
//  window.status="end function getTableNo";
  return ""; 
}

//row number = null if master table or required current row of detail
// return field value of given field name and table name
function get_field_value(tableName,fieldName,rowNumber) 
{
	
  //window.status="start function get_field_value "+fieldName;
  var fieldValue="";
  if (rowNumber==null)
  {
    fieldValue=document.getElementById(fieldName).value; 
  }
  else
  {
        var gridNo=getGridNo(tableName);
        var gridObj=gridObjectArray[gridNo];
	    var colNo = getColumnNo(gridObj,fieldName);
		//alert("colNo"+colNo);
		var rowId=gridObj.getRowId(rowNumber);
		//alert("rowId"+rowId);
     	fieldValue=gridObj.cells(rowId,colNo).getValue(); 
		//alert(fieldValue);
  }
  fieldValue=trim(fieldValue);
  //alert(fieldValue);
  //window.status="end function get_field_value "+fieldName;
  return fieldValue;
}

// set field value with given field value of given field name and given table name
// row number = null if master table or required current row of detail
function set_field_value(tableName,fieldName,fieldValue,rowNumber) 
{
  //window.status="start function set_field_value "+fieldName;
  
  
  if (rowNumber==null)
  {
    document.getElementById(fieldName).value=fieldValue;
  }
  else
  {
        var gridNo=getGridNo(tableName);
        var gridObj=gridObjectArray[gridNo];
	    var colNo = getColumnNo(gridObj,fieldName);
		var rowId=gridObj.getRowId(rowNumber);
  	    gridObj.cells(rowId,colNo).setValue(fieldValue);
   }
  fieldValue=fieldValue;
 // window.status="end function set_field_value "+fieldName;
  return fieldValue;
}

// return property number of given field name,table name and property name
// fieldName = null if get table property number
function getPropertyNo(tableName,fieldName,propertyName)
{
  //window.status="start function getPropertyNo";
  var tableNo=getTableNo(tableName); 
  var fieldNo=getFieldNo(tableName,fieldName); 
  var propertyNo=0;
  if (fieldName!="") 
  {
	  while(allFieldPropertyArray[tableNo+"*"+fieldNo+"*"+propertyNo]) 
	  {
  	   // window.status="in function getPropertyNo and propertyNo="+propertyNo;
            var currentPropertyName =trim(allFieldPropertyArray[tableNo+"*"+fieldNo+"*"+propertyNo].toLowerCase());
	    if (currentPropertyName==trim(propertyName.toLowerCase())) 

	    {
	       return propertyNo; 
	    }
	    propertyNo++;
	  } 
  }
  else 
  {
  	 while(tablePropertyArray[tableNo+"*"+propertyNo]) 
	  {
  	    //window.status="in function getPropertyNo and propertyNo="+propertyNo;
            var currentPropertyName =trim(tablePropertyArray[tableNo+"*"+propertyNo].toLowerCase());
	    if (currentPropertyName==trim((propertyName.toLowerCase()))) 
	    {
	       return propertyNo; 
	    }
	    propertyNo++;
	  } 
  }
  //window.status="end function getPropertyNo";
  return null;
}

// fieldName = null if get table property value
function getPropertyValue(tableName, fieldName,propertyName) 
{
  //window.status="start function getPropertyValue";
  var tableNo=getTableNo(tableName); 
  var fieldNo=getFieldNo(tableName,fieldName); 
  var propertyNo=0;//getPropertyNo(tableName,fieldName,propertyName); 
  var propertyValue=""
  if(fieldName!="")
  {
     while(allFieldPropertyArray[tableNo+"*"+fieldNo+"*"+propertyNo]) 
     {
      //window.status="in function getPropertyValue and propertyNo="+propertyNo;
      var currentPropertyName =trim(allFieldPropertyArray[tableNo+"*"+fieldNo+"*"+propertyNo].toLowerCase());
      if (currentPropertyName==trim(propertyName.toLowerCase())) 
      {
       propertyValue=trim(bean[tableNo+"*"+fieldNo+"*"+propertyNo]);
        if(propertyValue=="`" || propertyValue=="`")
        {
          propertyValue="";
        }
       return propertyValue; 
      }
      propertyNo++;
     } 
   }
   else
   {
    while(tablePropertyArray[tableNo+"*"+propertyNo]) 
    {
      //window.status="in function getPropertyValue and propertyNo="+propertyNo;
     var currentPropertyName =trim(tablePropertyArray[tableNo+"*"+propertyNo].toLowerCase());
     if (currentPropertyName==trim(propertyName.toLowerCase())) 
     {
        propertyValue=trim(tablePropertyValueArray[tableNo+"*"+propertyNo]);
        if(propertyValue=="`"|| propertyValue=="`")
        {
          propertyValue="";
        }
        return propertyValue; 
      }
      propertyNo++;
     } 
   }
 // window.status="end function getPropertyValue";
  return propertyValue; 
}

// fieldName = null if set table property value
function setPropertyValue(tableName, fieldName, propertyName, propertyValue) 
{
  //window.status="start function setPropertyValue";
  var tableNo=getTableNo(tableName); 
  var fieldNo=getFieldNo(tableName,fieldName); 
  var propertyNo=getPropertyNo(tableName,fieldName,propertyName); 
  if (propertyNo!="" || propertyNo!=null)
  {
	  if(fieldName==null || fieldName =="")
	  {
		  
	      tablePropertyValueArray[tableNo+"*"+propertyNo]=trim(propertyValue);
	      propertyValue=trim(tablePropertyValueArray[tableNo+"*"+propertyNo]);
	      return propertyValue; 
		  
	  }
	  else
	  {   
	      bean[tableNo+"*"+fieldNo+"*"+propertyNo]=trim(propertyValue);
	      propertyValue=trim(bean[tableNo+"*"+fieldNo+"*"+propertyNo]);
		 // alert(propertyValue);
		  var proValue=getPropertyValue(tableName,'', 'type').toLowerCase() ;
		  if(propertyName=="justify")
		  {
				propertyValue=propertyValue.toLowerCase();
				if(propertyValue.indexOf('l')!=-1)
				  {
				 	 propertyValue="left";
				  }
				if(propertyValue.indexOf('r')!=-1)
				  {
					  propertyValue="right";
				  }
				if(propertyValue.indexOf('c')!=-1)
				  {
				  	propertyValue="center";
				  }	
		  }
		  if(proValue=='detail')
		  {
			  if(propertyName=="column_type")
			  {
				  setColumnType(tableName,fieldName,propertyValue);
			  }
			  else if(propertyName=="display_width")
			  {
				  setColumnWidth(tableName,fieldName,propertyValue);
			  }
			  else if(propertyName=="prompt")
			  {
				  setColumnHeader(tableName,fieldName,propertyValue);
			  }

			  else if(propertyName=="justify")
			  {
				  setColumnJustify(tableName,fieldName,propertyValue);
			  }
		  }
		  else if(proValue=='master')
		  {
             if(propertyName=="prompt")
		     {
				  setLabel(tableName,fieldName,propertyValue);
		     }
			 else if(propertyName=="justify")
			  {
				  document.getElementById(fieldName).style.align=propertyValue;
			  }
		 }
	      return propertyValue; 
	  }
  }
  //window.status="end function setPropertyValue";
  return null; 
}

// fieldName = null if reset table property value
function resetPropertyValue(tableName, fieldName, propertyName) 
{

  //window.status="start function resetPropertyValue";
  var tableNo=getTableNo(tableName);
  var fieldNo=getFieldNo(tableName,fieldName);
  var propertyNo=getPropertyNo(tableName,fieldName,propertyName);
  var propertyValue="";
  if (propertyNo!="" || propertyNo!=null)
  {
     propertyValue=xmlBean[tableNo+"*"+fieldNo+"*"+propertyNo];
     bean[tableNo+"*"+fieldNo+"*"+propertyNo]=propertyValue;
  }
 // window.status="end function resetPropertyValue";
  return propertyValue;
}

//return daatabase value of given field of table. if row number is null for 
//master table and row number required for grid (detail table)
function getDatabaseValue(tableName, fieldName,rowNumber) 
{

  //window.status="start function getDatabaseValue";
  
  var dataBaseValue="";
  if(exeQryFlag == 1)
  {
       var xmlDoc = new ActiveXObject("Microsoft.XMLDOM"); 
       if(rowNumber)
       {
		   
	        var gridNo;
	        var gridobj;
	        try
	        {
	          gridNo=getGridNo(tableName);
	          gridobj=gridObjectArray[gridNo]
	        }
	        catch(e)
	        {
	          gridobj=tableName;
	          var colNo = gridobj.getColumnCount();
	          gridNo=getGridNo(gridobj.getHeaderCol(colNo-2));
	        }
	        var colNo = gridobj.getColumnCount();
	        var colStr=grid_bean[gridNo+"*"+gridNo+"*"+gridNo];
		var noRows = gridobj.getRowsNum();
		var fileName = gridobj.cells(gridobj.getRowId(0),colNo-2).getValue();
		if(fileName=="")
		{
		  return "";
		}
		xmlObj=loadXmlFile(fileName);
		for(ik=1,cl=0;ik<=noRows;cl++,ik++)
		{
		  //window.status="in function getDatabaseValue";
		  lst_col_val = gridobj.cells(gridobj.getRowId(cl),colNo-1).getValue();
		  if(lst_col_val != 0)
		  {
			for(r=0;r<noOfTag(xmlObj);r++)
			{
				if(firstLevelTagName(xmlObj,r) == "row")
				{
					if(rowNumber == firstLevelNodeText(xmlObj,r,"id"))
					{
						for(j=0;j<colStr.length;j++)
						{
							for(rc=0;rc<noOfFirstLevelTag(xmlObj,r);rc++)
							{
								var xmlFieldName=trim(secondLevelNodeText(xmlObj,r,rc,"id")).toUpperCase();
								if(xmlFieldName == trim(fieldName).toUpperCase())
								{
								     dataBaseValue = secondLevelNodeText(xmlObj,r,rc,"null");
								     return dataBaseValue;
								}
							}
						}
					}
				 }
			   }
		    }
		}
      }
      else
      {
		 	for(r=0;r<databaseValueArray.length;r++)
			{
				var fieldValue=databaseValueArray[r].split("$");
				if(fieldValue[0].toLowerCase()==trim(fieldName.toLowerCase()))
				{
					dataBaseValue=fieldValue[1];
					break;
				}
		    }
      }
   }
   //window.status="end function getDatabaseValue";
   return dataBaseValue;
}

function addRowInGrid(tableName)
{
  var gridNo=getGridNo(tableName);
  var gridObj=gridObjectArray[gridNo];
  var foreignKeyFields="";
  var tableNo="";
  if(Number(gridNo)>0)
  {
     foreignKeyFields=getPropertyValue(tableName,"","foreign_key_fields").toLowerCase();
     tableNo=getTableNo(tableName)-1;
     var rowId=gridObjectArray[gridNo-1].getSelectedId();
     if((isBlank(rowId) || rowId==null || rowId=='null') && foreignKeyFields.indexOf(bean[tableNo])!=-1)
     {
       alert("Select Row Of Relative Table");
       return true;
     }
  }   
  var addRowValue=0;
  var rowId=gridObj.getRowsNum();
  
 if(rowId!=0)
  {
	   var selRowId=gridObj.getSelectedId();
	   if(selRowId!="")
	   {
		   gridObj.selectRow(rowId-1,true);
	   }
       var lastColNo=gridObj.getColumnCount()-1;
	   var lastCellVal=gridObj.cells(gridObj.getSelectedId(),lastColNo).getValue();
	  for(var cnt=0;cnt<gridObj.getColumnCount()-2;cnt++)
	  {
		tableNo=getTableNo(tableName);
		var fieldName=bean[''+tableNo+"*"+cnt];
		var valueStr=getValueFromField(tableName,fieldName);
		var columnType=getPropertyValue(tableName,fieldName,"column_type").toLowerCase();
		var requiredValue=getPropertyValue(tableName,fieldName,"required").toLowerCase();
		var displayWidth=getPropertyValue(tableName,fieldName,"display_width").toLowerCase();
		// alert(fieldName+"="+valueStr+"="+columnType+"="+displayWidth+"=="+lastCellVal);
		if(isBlank(valueStr) && columnType=='ed' && displayWidth!=0 && requiredValue=="y")// && lastCellVal.indexOf("-1")!=-1)
		 {
			 alert("Required Fields Must Be Entered");
		    return true;
		 }
	  }
  }
 var str="";
  try
  {
	// alert(gridObj);
	  str=beforeAddRow(gridObj);
	//  alert("in be");
  }catch(e){str="";}
  addOneRow(gridObj,str,"I");
  try
  {
	  afterAddRow(gridObj);
  }catch(e){};
  rowId=gridObj.getSelectedId();
  var rowIndex=gridObj.getRowIndex(rowId);
  colTypeStr=resetColType(gridObj);
  gridObj.setColTypes(colTypeStr);  
  var firstDisplayCol=getFirstDisplayCol(gridObj);
  errorMessage="X";
  var colstr=grid_bean[gridNo+'*'+gridNo+'*'+gridNo];
  colstr=colstr.split(',');
  fieldObjectId=colstr[firstDisplayCol];
  //alert(fieldObjectId);
  gridObj.selectCell(rowIndex,firstDisplayCol,false,false,true);

  if(localeName!="english")
  {
	  var rowNum=gridObj.getSelectedId();
	  for(var c=0;c<gridObj.getColumnCount()-2;c++)
	  {
	     var fieldName=bean[''+tableNo+"*"+c];
	     var isCodeField=getPropertyValue(tableName,fieldName,"isa_code_field").toLowerCase();
	     if(isCodeField=='y')
	       {
				gridObj.setCellTextStyle(rowNum,c,"font-family:"+englishFontName+";font-size:"+englishFontSize)
	       }
	  }
  }
  writetostatus("");
  copyFromValueAtAddRow(gridObj);
  //window.status="end function addRowInGrid";
  return true;
}

// get grid object of given table name
function getGridObject(tableName)
{
  //window.status="start function getGridObject";
  var tableNo=0;
  var tableType=getPropertyValue(tableName,"","type").toLowerCase();
  if (tableType=="detail")
  {
      var gridNo=getGridNo(tableName);
      return gridObjectArray[gridNo];
  }
  //window.status="end function getGridObject";
  return null;
}

// get grid number of given table number
function getGridNo(tableName)
{
  //window.status="start function getGridNo";
  var tableNo=0;
  var gridNo=0;
  while(bean[tableNo])
  {
    //window.status="in function getGridNo and gridNo="+gridNo;
    var propertyValue=trim(getPropertyValue(bean[tableNo],"","type").toLowerCase());
    if(propertyValue=="detail")
    {
      if(trim(bean[tableNo].toLowerCase())==trim(tableName.toLowerCase()))
      {
        return gridNo;
      }
      gridNo++;
    }
    tableNo++;
  }
  //window.status="end function getGridNo";
  return null;
}


function killBackSpace(e)
{
	try
	{
		errorMessage="";
		e = e? e : window.event;
		var t = e.target? e.target : e.srcElement? e.srcElement : null;
		buttonId=t.id;
		var k = e.keyCode? e.keyCode : e.which? e.which : null;
		if(k==13 && (t.type!="button" && t.type!='textarea')) // ENTER key
		{
			event.keyCode = 9; // TAB key
		}
		else if(t.type=="button" && k==13)
		{
			return true;
		}
		//window.status=k+"==="+t+"===="+typeof(t)+"==="+t.name+"==="+t.type+"==="+e.srcElement;
		if (k == 91)//BACK key
		{
			return false;
		}
		if (k == 8)//BACK key
		{
			if(t.readOnly)
			{
			  return false;
			}
			else if(t.type== "text" || t.type== "textarea" ||  t.type=="password")
			{
			 return true;
			}
			else
			{
			 return false;
			}
		}
	}
	catch(er)
	{//alert(e);
	}
		//return true;
}

function cancel()
{
// local function
event.keyCode = 0;
event.cancelBubble = true;
return false;
}

function callLogin()
{
	baseurl=documentUrl;
    path=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";
    moduleName=baseurl.substring(path.length-1);
    moduleName=moduleName.substring(0,moduleName.indexOf("/"));
//	"http://localhost:8083/SCHOOL/jsplib/login.jsp"
	var url=path+moduleName+"/login.jsp";//path+pname;
	var winWidth = screen.width;
    var winHeight = screen.height;
	if(browserName.indexOf(ieStr)!=-1 && browserVer.indexOf("IE 6")!=-1)
	{
	   window.opener = top;
	   window.close();
   	   window.open(url,'','directories=no,fullscreen=yes,menubar=no,toolbar=yes,addressbar=no,statusbar=yes,scrollbars=yes,resizable= yes,width='+winWidth+',height='+winHeight+',left=0,top=0');
	}
	else
	{
		window.open('','_self','');
		window.close();
		window.open(url,'','directories=no,fullscreen=yes,menubar=no,scrollbars=yes,status=yes,location=no,addressbar=no,width='+winWidth+',height='+winHeight+',left=0,top=0');
	}
}

// call in jsp onLoad="doOnProgramLoad()"
function doOnProgramLoad()
{
	window.history.forward(0);
//	window.history.backward(0);
	try{
	var loginurl = documentUrl.substring(0,documentUrl.indexOf(projectName)+projectNameLength);
	loginurl = loginurl+"/jsplib/login.jsp";
	if(isBlank(document.getElementById("entryby").value))
	{
		alert("You Have Not Logged In / Session Has Ended.");
   		location.replace(loginurl);
		return true;
   	}
	document.getElementById("docUrl").value=documentUrl;
	}catch(e){}
	try
	{
		if(!isBlank(document.getElementById("recordStatus").value))
		{
			if(document.getElementById("recordStatus").value.indexOf("null")==-1)
			{
				alert(document.getElementById("recordStatus").value);
				document.getElementById("recordStatus").value="";
			}
		}
	}catch(e){}
	//try{
		if(typeof document.addEventListener!='undefined')
	{
		document.addEventListener('keydown', killBackSpace, false);
		document.addEventListener('mouseover', killBackSpace, false);
//		document.addEventListener('mousedown', killBackSpace, false);
//		document.addEventListener('mousemove', killBackSpace, false);
	}
	else if(typeof document.attachEvent!='undefined')
	{
		document.attachEvent('onkeydown', killBackSpace);
		document.attachEvent('onmouseover', killBackSpace);
//		document.attachEvent('onmousedown', killBackSpace);
//		document.attachEvent('onmousemove', killBackSpace);
	}
	else
	{
		if(document.onkeydown!=null)
		{
			var oldOnkeydown=document.onkeydown;
			document.onkeydown=function(e)
			{
				oldOnkeydown(e);
				killBackSpace(e);
			};
			var oldonmouseover=document.onmouseover;
			document.onkeydown=function(e)
			{
				oldonmouseover(e);
				killBackSpace(e);
			};
		}
		else
		{
			document.onkeydown=killBackSpace;
			document.onmouseover=killBackSpace;
		}
	}
//	}catch(e){}
	
	//window.onbeforeunload = function() { return "You work will be lost."; };
	formObject=document.forms[0];
	try
	{
	 var localeNameValue=document.getElementById("localeNameStr").value;
	 localeName=localeNameValue;
	}catch(e){localeName="";}
	if(localeName=="")
	{
	  localeName="english";
	}
	//changeInCss(localeName);
   try
	{
	  helpKeyOne=document.getElementById("helpKeyOne").value;
	 // alert("helpKeyOne="+helpKeyOne);
	}
   catch(e){helpKeyOne='F9';}
	try
	{
	  helpKeyTwo=document.getElementById("helpKeyTwo").value;
	}
	catch(e){helpKeyTwo='F10';}	
    var formName=formObject.name;
    showTreeOnSave=0;
    gridButtonVisible(false);
    var baseurl=document.URL;
    var path=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";
    moduleName=baseurl.substring(path.length-1);
	while(moduleName.indexOf("/")==0)
	{
		moduleName=moduleName.substring(1,moduleName.length);
	}
    moduleName=moduleName.substring(0,moduleName.indexOf("/"));
    var xmlFile = "../../config/"+moduleName+"/"+formName+".xml";
	if(moduleName=='jsplib')
	{
		moduleName="";
		xmlFile = "../config/"+formName+".xml";
	}
	for(var gridNo=0;gridNo<10;gridNo++)
	{
    	gridObjectArray[gridNo]="";
	}
    exeQryFlag=0;
	createFormBean(xmlFile);
	//alert(xmlFile);
    var formBean =bean;
	//alert(formBean);
	frameworkVersion=getFormPropertyValue("framework_version");
    currentObject=document.getElementById(bean["0*0"]);
    fieldObject=document.getElementById(bean["0*0"]);
	//alert(fieldObject);
    var treeValue=getFormPropertyValue("tree");
	//alert(treeValue);
	if(!isBlank(treeValue))
	{
		var treeStrArray=treeValue.split("#");

		for(var treeCnt=0;treeCnt<treeStrArray.length;treeCnt++)
		{
		  var treeArray=treeStrArray[treeCnt].split("~");
		  treeObjectArray[treeCnt]=new dhtmlXTreeObject(treeArray[0],"100%","100%",0);
		  treeObjectArray[treeCnt].enableTreeImages(true);
	      treeObjectArray[treeCnt].setImagePath("../../jslib/dhtmlxSuite_v412_pro/codebase/imgs/dhxtree_skyblue/");
		  
		}
	}
   	setSequence("L");
	try
	{
		var authStr=getAuthStr().toUpperCase();
		if(authStr.indexOf("A")!=-1 || authStr.indexOf("M")!=-1 || authStr.indexOf("D")!=-1)
		{
			var saveResumeAppl=getFormPropertyValue("saveResumeAppl");
			if(saveResumeAppl==null || saveResumeAppl=="n")
			{
				document.getElementById("SaveResume").style.display="none";
			}
			else if(saveResumeAppl=="y")
			{
				document.getElementById("SaveResume").style.display="";
			}
		}
	}catch(e){}
	if(!isBlank(moduleName))
	{
		setTextvalues();
	}
    extraOnProgramLoad();
	try
	{
    	afterProgramLoad();
	}catch(e){}
	if(localeName!="english")
	{
		//setTrans();
	}
	try
	{
		loadFromAuthStack();
	}
	catch(e){}
    try
    {
      //fieldObject.focus();
    }
    catch(e){}
}


function setTrans()
{
	/*google.load("elements", "1", {
            packages: "transliteration", "nocss" : true
          });*/
	try
	{
		var options = {
				sourceLanguage:
					google.elements.transliteration.LanguageCode.ENGLISH,
				destinationLanguage:
					[google.elements.transliteration.LanguageCode.MARATHI],
				shortcutKey: 'ctrl+g',
				transliterationEnabled: true
			};
	
			// Create an instance on TransliterationControl with the required
			// options.
			
		   transliterationControl =new google.elements.transliteration.TransliterationControl(options);
	// Add the STATE_CHANGED event handler to correcly maintain the state
			// of the checkbox.
			transliterationControl.addEventListener(
				google.elements.transliteration.TransliterationControl.EventType.STATE_CHANGED,
				transliterateStateChangeHandler);
	
			// Add the SERVER_UNREACHABLE event handler to display an error message
			// if unable to reach the server.
			transliterationControl.addEventListener(
				google.elements.transliteration.TransliterationControl.EventType.SERVER_UNREACHABLE,
				serverUnreachableHandler);
	
			// Add the SERVER_REACHABLE event handler to remove the error message
			// once the server becomes reachable.
			transliterationControl.addEventListener(
				google.elements.transliteration.TransliterationControl.EventType.SERVER_REACHABLE,
				serverReachableHandler);
			transliterationControl.toggleTransliteration();
			//transliterationControl.showControl('translControl');

			google.setOnLoadCallback(callBack);
	}catch(e){}
}
function callBack()
{
}

// Handler for STATE_CHANGED event which makes sure checkbox status
  // reflects the transliteration enabled or disabled status.
  function transliterateStateChangeHandler(e) 
  {
	document.getElementById('checkboxId').checked = e.transliterationEnabled;

  }

  
  // SERVER_UNREACHABLE event handler which displays the error message.
  function serverUnreachableHandler(e) {
	alert("Transliteration Server unreachable");
  }

  // SERVER_UNREACHABLE event handler which clears the error message.
  function serverReachableHandler(e) 
  {
	alert("Transliteration Server reachable");
  }
// frm = L for form load (select only)
// frm = S for save (select and update)
function setSequence(frm)
{
   // window.status="start function setSequence";
    var seqNo=0;
    var selectUpdate="";
    var selectQueryString="";
    var updateQueryString="";
    
    while(seq_bean[seqNo])
    {
      //window.status="in function setSequence and seqNo="+seqNo;
      queryString=seq_bean[seqNo+"*"+seqNo]+" ";
      selectQueryString=queryString;
      queryString=seq_bean[seqNo+"*"+seqNo+"*"+seqNo]+" ";
      updateQueryString=queryString;
      var valueString="";
      var occursNo=occurs(queryString,"%");
      var newResultData="";
      for(var valMapNo=0;valMapNo<occursNo;valMapNo++)
      {
        //window.status="in function setSequence and valMapNo="+valMapNo;
        queryString=queryString.substr(queryString.indexOf("%"))+" ";
        var fieldName=trim(queryString.substr(0,queryString.indexOf(" ")));
        fieldName=fieldName.replace("%","");
        var itemValue=document.getElementById(fieldName).value;
        valueString=valueString+itemValue+"~";
        selectQueryString=selectQueryString.replace("%"+fieldName,"'"+itemValue+"'");
      }
      getResultData="";
	  if(exeQryFlag==0 && frm=='S')
	  {
			newResultData="";
			if(seqFlag==0)
			{
			  seqFlag=1;
			  newExecuteQuery("test","test","jsplib/exeLoadData.jsp",'n',moduleName,"master",updateQueryString);
			  newResultData=getResultData;
			}
	  }
	  else
	  {
		  newExecuteQuery("test","test","jsplib/exeLoadData.jsp",'n',moduleName,"master",selectQueryString);
		  newResultData=getResultData;
	  }
      if(newResultData!="")
      {
        newResultData=newResultData.split("~");
        var primaryKeyFields=getPropertyValue(bean[0],"","primary_key_fields");
        primaryKeyFields=primaryKeyFields.split(",");
        for(var no=0;no<primaryKeyFields.length;no++)
        {
             var tableName=bean[0];

             var fieldName=getFieldName(tableName,primaryKeyFields[no]);
             var fieldValue=document.getElementById(fieldName).value;
             var arrayValue=newResultData[no];
             document.getElementById(fieldName).value=newResultData[no];
             var propertyValue=setPropertyValue(tableName,fieldName,"highest_value",newResultData[no]);
        }
      }
      var tableNo=0;
      if (frm=='S' && exeQryFlag==0)
      {
          while(bean[tableNo])
          {
            //window.status="in function setSequence and tableNo="+tableNo;
            var typeValue=getPropertyValue(bean[tableNo],"","type").toLowerCase();
            var gridNo=getGridNo(bean[tableNo]);
            if (typeValue=="detail" && gridObjectArray[gridNo].getRowsNum()>0)
            {
                copyFromValueAtSave(gridObjectArray[gridNo]);
            }
            tableNo++;
          }
      }
      seqNo++;
    }
    return null;
}

function doOnFieldFocusColor(currentObject)
{
	try
	{
		if(currentObject.type!="button")
		   {
			  currentObject.style.background="#FFFFCC";
		   }
		if(currentObject.type=="button")
		   {
			  currentObject.style.background="#F9E6EE";
		   }
	}catch(e){}
}
// call in jsp onFocus="doOnFieldFocus(this)"
function doOnFieldFocus(currentObject)
{
//window.status=" currentObject.id : "+currentObject.id+"  fieldObject.id : "+fieldObject.id+"  validFlag : "+validFlag+" validFieldFlag : "+ validFieldFlag;
  var itmtype="";
  try{
	  itmtype=currentObject.type;
 // alert(document.getElementById(fieldObjectId).type);
  }catch(e){}
  fieldObjectId=currentObject.id;
//alert(currentObject.id  +"===="+fieldObject.id+"============="+validFlag);
try{
	  if(currentObject.id != fieldObject.id && validFlag != 0)
	  {
		validFieldFlag=1;
		fieldObject.focus();
	  }
	  else
	  {
		 validFieldFlag=0;
		 if(localeName!="english")
		 {
		 	var regionalField=","+regionalFields;
		 	var regionalFieldId=","+currentObject.id+",";
			 if(regionalField.indexOf(regionalFieldId)!=-1)
			{
				writetostatus("For Marathi Press ctrl+g Or F12");
			}
			else
			{
				writetostatus("For English Press ctrl+g Or F12");
			}
		 }
	  }
	}
catch(e){}
//   var tableName=getTableName(fieldObject.id);
//   var propertyValue=getPropertyValue(tableName,fieldObject.id,"case_restriction").toLowerCase();
   var tableName=getTableName(currentObject.id);
   var propertyValue=getPropertyValue(tableName,currentObject.id,"not_allowed_char").toLowerCase();
   //alert(propertyValue.indexOf('@'));
  /* if(Number(propertyValue.indexOf('@'))==-1)
   {
	    //alert(1111);
   		propertyValue="@"+propertyValue;
		setPropertyValue(tableName,currentObject.id,"not_allowed_char",propertyValue);
   }*/
  doOnFieldFocusColor(currentObject);
  extraOnFieldFocus(currentObject);
  var buttonName="Delete_Row,First,Previous,Next,Last,Delete Entry";
 if(buttonName.indexOf(currentObject.id)==-1)
 {
 	gridButtonVisible(false);
 }
 var editAllowValue=getEditAllow(tableName,currentObject.id);
 var primaryKeyFields=getPropertyValue(tableName,'','primary_key_fields');
//window.status=primaryKeyFields.indexOf(currentObject.id)+"==="+primaryKeyFields+"==="+currentObject.id+"==="+fieldObject.id+"=="+validFlag+"==="+validFieldFlag+"=="+itmtype;
 if(itmtype.indexOf("text")!=-1 && !isBlank(currentObject.value) && editAllowValue=="n" && primaryKeyFields.indexOf(currentObject.id)==-1)
 {
	editAllowValue=editAllowField(tableName,currentObject.id,editAllowValue);
 }
//window.status="end doOnFieldFocus "+currentObject.id;
}
// call in jsp onBlur="doOnFieldBlur(this)"
function doOnFieldBlurColor(currentObject)
{
	try
	{
		if(currentObject.type!="button")
	   {
	      currentObject.style.background="#FFFFFF";
	   }
		if(currentObject.type=="button")

	   {
		   //alert("button");
	      currentObject.style.background="#DDE3E9";
	   }
	}
	catch(e)
	{
	}
}
function doOnFieldBlur(currentObject)
{

//window.status="start doOnFieldBlur "+currentObject.id+"==="+validFieldFlag;
		//alert(currentObject.id+"      "+fieldObjectId+"     "+validFlag+"==="+currentObject.type);
/*	google.language.translate(currentObject.value, "en", "es", function(result) 
	{ if (!result.error) 
	{ 
	var container = document.getElementById(currentObject.id); 
	container.value= result.translation; } }); 
*/
	  doOnFieldBlurColor(currentObject);
      if(currentObject.type=='button' && (currentObject.id=="Return" || currentObject.id=="Close"))
	  {
		  try
		  {
		  	window.document.focus();
		  }catch(e){}
		  try
		  {
			  document.getElementById(bean[0+"*"+0]).select();
			  document.getElementById(bean[0+"*"+0]).focus();
		  }
		  catch(e)
		  {
			    var columnName=bean[0+"*"+0];
				var tableName=bean[0];
				var tbTyp=getPropertyValue(tableName,"","type");
				//alert(tableName);
			   // document.getElementById(tableName).focus();
			   if(tbTyp=="detail")
			   {
				var gridObject=getGridObject(bean[0]);
				gridObject.selectRow(0,true);
				var rowId=gridObject.getSelectedId();
			    var rowIndex=gridObject.getRowIndex(rowId);
       			var colTypeStr=getColTypeStr(gridObject);
			    var firstDisplayCol=getFirstDisplayCol(gridObject);
		        gridObject.setColTypes(colTypeStr);
	      		gridObject.selectCell(rowIndex,firstDisplayCol,false,false,true);
			   }
		  }
		  
	  }
	  if(currentObject.type.toLowerCase()=='select-multiple')
	   {
    	    var tableName=getTableName(currentObject.id);
			var fieldName=currentObject.id;
			var mapToField=getPropertyValue(tableName,fieldName,'mapToField');
			if(mapToField!="")
			{
				   getMultipleSelect(tableName,fieldName,mapToField);
			   	   fieldValid=extraOnFieldBlur(currentObject);
				   return true;
			 }
	   }
	if(currentObject.type!='button')
	{
		validFlag = 0;
		fieldObject = currentObject;
		var fieldName=currentObject.id;
		//alert(fieldName);
		//window.status="doOnFieldBlur =="+fieldName;
		var valid=validate(fieldName,currentObject.value);
	   //window.status="doOnFieldBlur =="+fieldName +"==="+valid;
	
		if(!valid)
		{
			return false;
		}
		else if(valid)
		{
		   if(currentObject.type.toLowerCase()=='select-one')
		   {
				var tableName=getTableName(currentObject.id);
				var fieldName=currentObject.id;
				var mapToField=getPropertyValue(tableName,fieldName,'mapToField');
				if(mapToField!="")
				{
					   getMultipleSelect(tableName,fieldName,mapToField);
				}
		   }
		   extraOnFieldBlur(currentObject);
		   var tableName=getTableName(fieldObject.id);
		   var tableNo=getTableNo(tableName);
		   var primaryKeyFields=getPropertyValue(tableName,"",'primary_key_fields');
		   var deleteAllow=getPropertyValue(tableName,"",'deleteAllow');
		   //alert("primaryKeyFields="+primaryKeyFields);
		   if(primaryKeyFields!="")
		   {
			  primaryKeyFields=primaryKeyFields+",";
			  //alert(primaryKeyFields);
			  primaryKeyFields= primaryKeyFields.split(',');
			  var len=primaryKeyFields.length-1;
//			  alert(tableName+"fldNm="+primaryKeyFields+" =="+len+primaryKeyFields[len-1]);
			  var fldNm=getFieldName(tableName,primaryKeyFields[len-1]);	//----------22-4-2011 primaryKeyFields[len-1]
			  var database=getPropertyValue(tableName,'',"database_block").toLowerCase();
			  if(database=="y" && document.getElementById(fldNm).value!="" &&  fldNm==fieldName  && exeQryFlag==0 && mstExeQryFlag==0)
			  {
				 mstExeQryFlag=1;
				 document.getElementById(fieldName).readOnly=true;
				 var tableExeQueryFlag=tableExecuteQuery();
				 var deleteAllow='n';
				 try
				 {
					 deleteAllow=getPropertyValue(tableName,"",'deleteAllow').toLowerCase();
				 }catch(e){}
				 try
				 {
					 if(exeQryFlag==1 && deleteAllow=='y')
					 {
						  document.getElementById("Delete_Entry").style.display="";
					 }
					 else
					 {
						  document.getElementById("Delete_Entry").style.display="none";
					 }
				 }catch(e){}
			  }
		   }
		}
	}
	return true;
//window.status="end doOnFieldBlur "+currentObject.id+"=validFieldFlag="+validFieldFlag+"validFlag="+validFlag+"="+key;
}

// if blank value given to first column of last row then delete row
function doOnPreValidation(gridObj,rowno,colno,colnm,colval)

{
  var edCnt=0;
  gridObj=gridObj;
  var colTypeStr=getColTypeStr(gridObj);
  gridObj.setColTypes(colTypeStr);
   var colCnt=gridObj.getColumnCount()-1;
   var tableName=gridObj.getHeaderCol(colCnt);
   var primaryKeyFields=getPropertyValue(tableName,"",'primary_key_fields').toLowerCase();
   primaryKeyFields=primaryKeyFields.split(",");
   var len=primaryKeyFields.length;
   var columnName=getPropertyValue(tableName,colnm,'column_nm').toLowerCase();
//   alert(primaryKeyFields[0]+"=="+columnName.toLowerCase()+"=="+ colval);
  var propertyValue=getPropertyValue(tableName,colnm,"not_allowed_char").toLowerCase();
   //alert(propertyValue.indexOf('@'));
   /*if(Number(propertyValue.indexOf('@'))==-1)
   {
	    //alert(1111);
   		propertyValue="@"+propertyValue;
		setPropertyValue(tableName,colnm,"not_allowed_char",propertyValue);
   }*/
   if(primaryKeyFields[len-1]==columnName.toLowerCase() && colval=="")
   {
		 if(showAlert("3502^","","",2))
		 {
			gridObj.deleteSelectedItem();
			document.getElementById("Save").focus();
			var rowNo=gridObj.getRowsNum()-1;
			 for(;rowNo>=0;rowNo--)
			 {
				  var colNo = gridObj.getColumnCount()-1;
				  var lastVal=gridObj.cells(gridObj.getRowId(rowNo),colNo).getValue();
				  if(lastVal.indexOf("-1")==-1)
				  {
					  gridObj.selectRow(rowNo,false);
					  var colTypeStr=getColTypeStr(gridObj);
					  gridObj.setColTypes(colTypeStr);
					  //var firstDisplayCol=getFirstDisplayCol(gridObj);
					  //gridObj.selectCell(rowNo,firstDisplayCol,false,false,true);			
					  break;
				  }
			 }
			//  gdel_row_flg = 0;
			  validFieldFlag=1;
			validFlag=1;
			return true;
		 }
      	 gdel_row_flg = 1;
  }
  else
  {
      return true;
  }
}
// extra cell validation
function doOnExtraCellValidation(gridObj,rowno,colno,colnm,colval)
{
   //window.status="start function doOnExtraCellValidation";
   //reSetColType(gridObj);
   
   selectedRowNo=rowno;
   selectedColNo=rowno;
   grd_cl_flg=0
   gridObj=gridObj;
   doOnRowSelected_V1(gridObj);
   var colCnt=gridObj.getColumnCount()-1;
   var rowId=gridObj.getSelectedId();
   var rowIndex=gridObj.getRowIndex(rowId);
   var tableName=gridObj.getHeaderCol(colCnt);
   var colTypeStr="";
   var primaryKeyFields=getPropertyValue(tableName,"",'primary_key_fields').toLowerCase();
   primaryKeyFields=primaryKeyFields.split(",");
   var len=primaryKeyFields.length;
   var columnName=getPropertyValue(tableName,colnm,'column_nm').toLowerCase();
   if(primaryKeyFields[len-1]==columnName.toLowerCase() && colval!="")

   {

     var colNoStr="";
     var rowValueStr="";
     var curRowNo=gridObj.getRowIndex(gridObj.getSelectedId());
     for(var cnt=0;cnt<primaryKeyFields.length;cnt++)

     {

       var fieldName=getFieldName(tableName,primaryKeyFields[cnt]);
       var colNumber=getColumnNo(gridObj,fieldName);
       colNoStr=colNoStr+colNumber+"~";
       rowValueStr=rowValueStr+gridObj.cells(gridObj.getSelectedId(),colNumber).getValue()+"~";
      }
      if(duplicateChecking(gridObj,colNoStr,rowValueStr,curRowNo))
      {
        return false;
      }
/*      else
      {
        return true;
      }*/
   }
   var fieldQuery=getPropertyValue(tableName,colnm,'fieldquery');
   if((fieldQuery.toLowerCase()).indexOf('select ')!=-1)
   {
	var returnVal=fieldExecuteQuery(tableName,'detail',colnm,fieldQuery);
	return returnVal;
   }
   //window.status="end function doOnExtraCellValidation";
   return true;
}

// if curson on last column of last row then add record 
//and cursor goes next row of first editable column
function doOnMyKeyListener(key)
{
  // window.status="start function doOnMyKeyListener=="+key;
   if(!gridObj)
   { 
     return false;
   }
   grd_cl_flg=1;
   var colTypeStr="";
// alert(gridObj+"==="+ev+"===="+ev.id);
   var colCnt=gridObj.getColumnCount()-1;
   var colno=gridObj.getSelectedCellIndex();
   var rowId=gridObj.getSelectedId();
   var rowIndex=gridObj.getRowIndex(rowId);
   var tableName=gridObj.getHeaderCol(colCnt);
   var lastDisplayCol=getLastDisplayCol(gridObj);
   var firstDisplayCol=getFirstDisplayCol(gridObj);
   var nextDisplayCol=getNextDisplayCol(gridObj,colno);
   var autoAddNewRow=getPropertyValue(tableName,'','autoAddNewRow').toLowerCase();
//   alert(colCnt-lastDisplayCol+" lastDisplayCol="+colCnt+"colCnt=="+colno+"==="+lastDisplayCol+"=firstDisplayCol="+firstDisplayCol+"=nextDisplayCol="+nextDisplayCol+"=colno="+colno+"=gridObj.getRowsNum()="+gridObj.getRowsNum());
try
{
  errorMessage="";
  if (colno==(colCnt-lastDisplayCol))
   {
		var rowIndex_1=rowIndex;
		for(;rowIndex_1<=gridObj.getRowsNum();rowIndex_1++)
		{
			  var colNo = gridObj.getColumnCount()-1;
			  var lastVal=gridObj.cells(gridObj.getRowId(rowIndex_1),colNo).getValue();
			  if(lastVal.indexOf("-1")==-1)
			  {
				  rowIndex=rowIndex_1;
				  //rowIndex_1++;
				  break;
			  }
		}
		var rowNo=gridObj.getRowsNum()-1;
                for(;rowNo>=0;rowNo--)
                {
                         var colNo = gridObj.getColumnCount()-1;
                         var lastVal=gridObj.cells(gridObj.getRowId(rowNo),colNo).getValue();
                         if(lastVal.indexOf("-1")==-1)
                         {
                                 if(rowIndex==rowNo)
                                 {
                                         rowIndex=gridObj.getRowsNum()-1;
                                 }
                                 break;
                         }
                }

//		alert(rowIndex_1+"==="+rowIndex+"==="+gridObj.getRowsNum());
      if (rowIndex==gridObj.getRowsNum()-1  && autoAddNewRow!='n' )
      {
	      colTypeStr=resetColType(gridObj);
	      addOneRow(gridObj,"","I");
		  gridObj.setColTypes(colTypeStr);
	      copyFromValueAtAddRow(gridObj);
	      //doOnRowSelected_V1(gridObj);
	      rowId=gridObj.getSelectedId();
	      rowIndex=gridObj.getRowIndex(rowId);
		  firstDisplayCol=getFirstDisplayCol(gridObj);
	      gridObj.selectCell(rowIndex,firstDisplayCol,false,false,true);
       }
     else if (autoAddNewRow!='n')
      {
	    colTypeStr=getColTypeStr(gridObj);
	    gridObj.setColTypes(colTypeStr);
	    rowIndex=rowIndex+1;
		for(;rowIndex<gridObj.getRowsNum();rowIndex++)
		{
			  var colNo = gridObj.getColumnCount()-1;
			  var lastVal=gridObj.cells(gridObj.getRowId(rowIndex),colNo).getValue();
			  if(lastVal.indexOf("-1")==-1)
			  {
				  gridObj.selectRow(rowIndex,true);
				  var colTypeStr=getColTypeStr(gridObj);
				  gridObj.setColTypes(colTypeStr);
				  var firstDisplayCol=getFirstDisplayCol(gridObj);
				  gridObj.selectCell(rowIndex,firstDisplayCol,false,false,true);			  
				  break;
			  }
		}
	   // gridObj.selectCell(rowIndex+1,firstDisplayCol,false,false,true);
      }
   }
   else
   {
	colTypeStr=getColTypeStr(gridObj);
	gridObj.setColTypes(colTypeStr);
	gridObj.selectCell(rowIndex,nextDisplayCol,false,false,true);
   }
}catch(e){}
grd_cl_flg=0;
validFieldFlag=0;
validFlag=0;
return false;
   //window.status="end function doOnMyKeyListener";
}
// return last display column of given gird object
function getLastDisplayCol(gridObj)
{
   var lastDisplayCol=0;
   var colCnt=gridObj.getColumnCount()-1;
   for(;colCnt>=0;colCnt--)
   {
	  
	if(gridObj.getColType(colCnt)!="ro")// || Number(gridObj.getColWidth(colCnt))>0)
	{
	   lastDisplayCol--;
	   break;
	}
	lastDisplayCol++;
   }
   return lastDisplayCol;
}

// return first display column of given gird object
function getFirstDisplayCol(gridObj)
{
   var firstDisplayCol=0;
   var colCnt=gridObj.getColumnCount()-1;
   for(;firstDisplayCol<colCnt;firstDisplayCol++)
   {
	if(Number(gridObj.getColWidth(firstDisplayCol))>0 && gridObj.getColType(firstDisplayCol)!="ro")
	{
	   break;
	}
   }
   return firstDisplayCol
}

// return next display column of given gird object
function getNextDisplayCol(gridObj,colNo)
{
   var nextDisplayCol=colNo;
   var colCnt=gridObj.getColumnCount()-1;
   for(;nextDisplayCol<colCnt;nextDisplayCol++)
   {
	if(Number(gridObj.getColWidth(nextDisplayCol))>0 && gridObj.getColType(nextDisplayCol)!="ro")
	{
	   break;
	}
   }
   return nextDisplayCol;
}


// reset column type to xml setting
function resetColType(gridObj)
{
   var lastColNo=gridObj.getColumnCount()-1;
   var rowId=gridObj.getSelectedId();
   var tableName=gridObj.getHeaderCol(lastColNo);
   var tableNo=getTableNo(tableName);
   var fieldNo=0;
   var colTypeStr="";
   while(bean[""+tableNo+"*"+fieldNo])
   {
	var fieldName=bean[""+tableNo+"*"+fieldNo].toLowerCase();
	var colType=getPropertyValue(tableName,fieldName,'column_type');
        colTypeStr=colTypeStr+colType+",";
	fieldNo++;
   }
   colTypeStr=colTypeStr.substr(0,colTypeStr.length-1);
   gridObj.setColTypes(colTypeStr);
   return colTypeStr;
}

// get column type to xml setting
function getColTypeStr(gridObj)
{
   var lastColNo=gridObj.getColumnCount()-1;
   var rowId=gridObj.getSelectedId();
   var tableName=gridObj.getHeaderCol(lastColNo);
   var tableNo=getTableNo(tableName);
   var fieldNo=0;
   var colTypeStr="";
   var primaryKeyFields=","+getPropertyValue(tableName,"",'primary_key_fields').toLowerCase()+",";
   var lastCellVal=0;
   if(!isBlank(rowId))
   {
	   lastCellVal=gridObj.cells(rowId,lastColNo).getValue();
   }
   while(bean[""+tableNo+"*"+fieldNo])
   {
	var fieldName=bean[""+tableNo+"*"+fieldNo].toLowerCase();
	var colType=getPropertyValue(tableName,fieldName,'column_type');
	if (colType!="")
	{
		if(lastCellVal==0)
		{
		   colTypeStr=colTypeStr+colType+",";
		}
		else
		{
		   var columnName=getPropertyValue(tableName,fieldName,'column_nm');

		   if (primaryKeyFields.indexOf(","+columnName+",")!=-1)
		   {
		     colTypeStr=colTypeStr+"ro"+",";
		    }
		   else
		   {
		     colTypeStr=colTypeStr+colType+",";
		   }
		}
	}
	fieldNo++;
   }
   colTypeStr=colTypeStr.substr(0,colTypeStr.length-1);
   return colTypeStr;
}



// doOnRowSelected_V1 function -> if current row is old record 
// then all primary key fields column type set "ro" and Delete_Row button set disable 
// if current row is new record
// then set column type to bean column type set "ro" and Delete_Row button set enable  
function doOnRowSelected_V1(gridObj)
{
   gridObject=gridObj;
   var lastColNo=gridObj.getColumnCount()-1;
   var rowId=gridObj.getSelectedId();
   var tableName=gridObj.getHeaderCol(lastColNo);
   var enablePaging=getPropertyValue(tableName,"","enablePaging").toLowerCase();
   if(enablePaging=="y")
   {
	   gridButtonVisible(false);
   }
   else
   {
      gridButtonVisible(true);
   }
   var tableNo=getTableNo(tableName);
   var fieldNo=0;
   var colTypeStr=getColTypeStr(gridObj);
   gridObj.setColTypes(colTypeStr);  
   var primaryKeyFields=","+getPropertyValue(tableName,"",'primary_key_fields').toLowerCase()+",";
   var deleteAllow=getPropertyValue(tableName,"",'deleteAllow').toLowerCase();
   var lastCellVal=gridObj.cells(rowId,lastColNo).getValue();
   var firstDisplayCol=getFirstDisplayCol(gridObj);
   var lastCellVal=gridObj.cells(rowId,lastColNo).getValue();
   var firstCellVal=gridObj.cells(rowId,firstDisplayCol).getValue();
   try
   {
	   if( (Number(lastCellVal)==0 || deleteAllow=='y') )//&& firstCellVal!="")
	   {
		   //alert(1);
          document.getElementById("Delete_Row").style.display='';
//	      document.getElementById("Delete_Row").disabled=false;
	   }
	   else
	   {
		     //alert(1);
//	      document.getElementById("Delete_Row").disabled=true;
          document.getElementById("Delete_Row").style.display='none';
	   }
   }catch(e){}
  // hideShowRow(gridObj);
  var exportDataToPdf=getPropertyValue(tableName,"","exportDataToPdf").toLowerCase();
  var exportDataToExcel=getPropertyValue(tableName,"","exportDataToExcel").toLowerCase();
  if(exportDataToPdf=="y")
  {
	  document.getElementById("Run_Report_Pdf").style.display='';
  }
  else if(exportDataToPdf=="n")
  {
	  document.getElementById("Run_Report_Pdf").style.display='none';
  }
  if(exportDataToExcel=="y")
  {
	  document.getElementById("Run_Report_Excel").style.display='';
  }
  else if(exportDataToExcel=="n")
  {
	  document.getElementById("Run_Report_Excel").style.display='none';
  }
  return true;
}

// hide rows of given grid

function hideShowRow(curGridObj)
{
   gridObj=curGridObj;
   var colCnt=curGridObj.getColumnCount()-1;
   var tableName=curGridObj.getHeaderCol(colCnt);
   var curGridNo=getGridNo(tableName);
   var rowId=curGridObj.getSelectedId();
   var primaryKeyFields=getPropertyValue(tableName,"",'primary_key_fields').toLowerCase();
   primaryKeyFields=primaryKeyFields.split(",");
   var primaryKeyValStr="";
   for(var i=0;i<primaryKeyFields.length;i++)
   {
       try
       {
        var fieldName=getFieldName(tableName,primaryKeyFields[i]);
        var columnNo=getColumnNo(curGridObj,fieldName);
        var fieldName=getFieldName(tableName,primaryKeyFields[i]);
   		primaryKeyValStr=primaryKeyValStr+curGridObj.cells(rowId,columnNo).getValue()+"~";
       }catch(e){}
   }
   //window.status=primaryKeyValStr;
   var tableNo=0;
 while(bean[tableNo])
   {
	   var tableType=getPropertyValue(bean[tableNo],"","type").toLowerCase();
	   if(tableType=="detail")
	   {
           var gridNo=getGridNo(bean[tableNo]);
		   var primaryKeyFields_1=getPropertyValue(bean[tableNo],"",'primary_key_fields').toLowerCase();
		   var foreignKeyFields=getPropertyValue(bean[tableNo],"","foreign_key_fields").toLowerCase();
		   primaryKeyFields_1=primaryKeyFields_1.split(",");
		   var gridObj=gridObjectArray[gridNo];
		   colCnt=gridObj.getColumnCount()-1;
		   tableName=gridObj.getHeaderCol(colCnt);
		   if(Number(gridNo)>Number(curGridNo) && tableName==bean[tableNo])
		   {
			   var foreignKeyFieldsArray=foreignKeyFields.split(",");
			   var forFieldName="";
			   if (gridObj.getRowsNum()>0 && foreignKeyFields.indexOf(tableName)!=-1) 
			   {
					for(var i=0;i<foreignKeyFieldsArray.length;i++)
					{
						var foreignKeyVal=foreignKeyFieldsArray[i].split('=');
						var first_tableName_fieldName=foreignKeyVal[0].split(".");
						var second_tableName_fieldName=foreignKeyVal[1].split(".");
						var fieldName="";
						if(first_tableName_fieldName[0]==tableName)
						{
						  fieldName=getFieldName(first_tableName_fieldName[0],trim(first_tableName_fieldName[1]));
						  forFieldName=forFieldName+fieldName+",";
						}
						else if (second_tableName_fieldName[0]==tableName)
						{
						  fieldName=getFieldName(second_tableName_fieldName[0],trim(second_tableName_fieldName[1]));
						  forFieldName=forFieldName+fieldName+",";
						}		    
						foreignKeyFields=foreignKeyFields.replace(foreignKeyFieldsArray[i],"*");
					}
					for(var hideRowCnt=0;hideRowCnt<gridObj.getRowsNum();hideRowCnt++)
					{   
							var rowId=gridObj.getRowId(hideRowCnt);
							var rowIndex =gridObj.getRowIndex(rowId);
							var forFieldName_1=forFieldName.split(",");
							var foreignKeyValStr="";
							for(var i=0;i<forFieldName_1.length-1;i++)
							{

								 var columnNo=getColumnNo(gridObj,forFieldName_1[i]);
								 var valCellValue=gridObj.cells(rowId,columnNo).getValue();
								 foreignKeyValStr=foreignKeyValStr+valCellValue+"~";
							}
							gridObj.selectRow(rowIndex,false);
	                        //window.status="primaryKeyValStr="+primaryKeyValStr+"==foreignKeyValStr="+foreignKeyValStr;
							var primaryKeyValStrArray=primaryKeyValStr.split("~");
							var foreignKeyValStrArray=foreignKeyValStr.split("~");
							//alert("primaryKeyValStr="+primaryKeyValStr+"==foreignKeyValStr="+foreignKeyValStr);
							if(primaryKeyValStrArray.length==foreignKeyValStrArray.length)
							{
								if (foreignKeyValStr==primaryKeyValStr)
								{
									gridObj.setRowHidden(rowId,false);
								}
								else
								{
									gridObj.setRowHidden(rowId,true);
								}
						   }
					 }
			    }
		    }
	   }
	   tableNo++;
  }
 return true;
}

// call exeucute for all table level executequery create & execute
function tableExecuteQuery()
{
 //window.status="start function tableExecuteQuery";
 var fileName = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
 fileName=fileName+"/config/"+moduleName+"/"+formObject.name+"_select.txt";
 loadXmlContent(fileName);
 for(var tableCnt=0;tableCnt<selectArray.length-1;tableCnt++)
 {
	 var tableName=bean[""+tableCnt];
	 var tableType=getPropertyValue(tableName,"","type").toLowerCase();
	 var database=getPropertyValue(tableName,"","database_block").toLowerCase();
	 if(database=='y')
	 {
		 var tableQuery=getPropertyValue(tableName,"","query");
		// try
		 {
			 if(tableQuery=="")
			 {
				 tableQuery=selectArray[tableCnt];
			 }
			 dummyInsDel();
			var colTypeStr="";
			// if editAllowQuery result get 0 then edit all fields else can't edit all field
			setZeroValueFlag="n";
			 if(tableType=="detail")
			 {
				 var gridObject=getGridObject(tableName);
				 colTypeStr=getColTypeStr(gridObject);
				 if(colTypeStr.indexOf("tree")==-1)
				 {
		 	 	    newExecuteQuery(tableName,"nill","jsplib/exeLoadData.jsp","n",moduleName,tableType,tableQuery);
				 }
			 }
			 else
			 {
		 	 	newExecuteQuery(tableName,"nill","jsplib/exeLoadData.jsp","n",moduleName,tableType,tableQuery);
			 }
		 }
	// catch(e){}
	 }
	try
	{
		if(tableType=="master")
		{
			mapFieldsAfterExe(tableName);
	  		afterExecuteQuery(tableName);
		}
	}catch(e){}  
}
progress();
 //window.status="end of function tableExecuteQuery";
 try
 {
	 afterFieldExecuteQuery();
 }catch(e){}
 return true;
}
function mapFieldsAfterExe(tableName)
{
var fileNameArray=queryFieldName.split(",");
for(var fieldCnt=0;fieldCnt<fileNameArray.length-1;fieldCnt++)
{
	var mapTabelName=getTableName(fileNameArray[fieldCnt]);
	if(mapTabelName==tableName)
	{
		var mapTabelType=getPropertyValue(mapTabelName,"","type");
		var fieldqueryMap=getPropertyValue(mapTabelName,fileNameArray[fieldCnt],"fieldquery_map");
		if(fieldqueryMap!="")
		{
			if(fieldqueryMap.indexOf(",")!=-1)
			{
			   var mapFieldQuery=getPropertyValue(mapTabelName,fileNameArray[fieldCnt],"fieldquery");
	//	alert(mapTabelName+"==="+mapTabelType+"==="+fieldqueryMap+"==="+mapFieldQuery);
			   if(mapFieldQuery!="")
			   {
				   if (mapTabelType=="master")
				   {
					  fieldExecuteQuery(mapTabelName,mapTabelType,fileNameArray[fieldCnt],mapFieldQuery);
				   }
				   else if (mapTabelType=="detail")
				   {
					 var mapGridObject=getGridObject(mapTabelName);
					 var rowNum=mapGridObject.getRowsNum();
					  for(var r=1;r<=rowNum;r++)
					 {
						mapGridObject.selectRow(mapGridObject.getRowIndex(r),true);
						fieldExecuteQuery(mapTabelName,mapTabelType,fileNameArray[fieldCnt],mapFieldQuery);
					 }
				  }
			   }
			}
		}
	 }
   }
}
// call exeucute for all field level executequery map values in query & execute and result map of given table
function allFieldExecuteQuery(tableName)
{
    var fieldNo=0;
    var tableNo=getTableNo(tableName);
    var tableType=getPropertyValue(tableName,"","type").toLowerCase();
    while(bean[tableNo+"*"+fieldNo])
    {
       var fieldName=bean[tableNo+"*"+fieldNo];
       //window.status="in function allFieldExecuteQuery start of  field level execute query table name ="+ bean[tableNo]+" and field name="+fieldName;
       var fieldQuery=getPropertyValue(tableName,fieldName,'fieldquery');
       if(fieldQuery.toLowerCase().indexOf('select')!=-1)
       {
         var rowNum=1;
         if(tableType=='detail')
         {
            var gridNo=getGridNo(tableName);
            rowNum=gridObjectArray[gridNo].getRowsNum();
         }
         for(var r=1;r<=rowNum;r++)
         {
           if(tableType=='detail')
           {
              gridObjectArray[gridNo].selectRow(gridObjectArray[gridNo].getRowIndex(r),true);
           }
           fieldExecuteQuery(tableName,tableType,fieldName,fieldQuery);
         }
       }
       fieldNo++;
    }
    return true;
}

// call exeucute for all field level executequery map values in query & execute and result map
function fieldExecuteQuery(tableName,tableType,fieldName,fieldQuery)
{
// window.status="start of function fieldExecuteQuery";
 var fieldValue="";
 var tableNo=0;
 var gridNo=0;
 if (tableType=='detail')
 {
    gridNo=getGridNo(tableName);
    var curRowId=gridObjectArray[gridNo].getSelectedId();
    var curColNo=getColumnNo(gridObjectArray[gridNo],fieldName);
    fieldValue=gridObjectArray[gridNo].cells(curRowId,curColNo).getValue();
 }
 else
 {
    fieldValue=document.getElementById(fieldName).value;
 }
 getResultData="";
 if(fieldValue!="")
 {
	 if((fieldQuery.toLowerCase()).indexOf('select ')!=-1)
	 {
		  newExecuteQuery(tableName,fieldName,"jsplib/exeLoadData.jsp","n",moduleName,tableType,fieldQuery);
		  var getFieldQueryMap=getPropertyValue(tableName,fieldName,'fieldquery_map');
		  if(getFieldQueryMap!="")
		  {
			  getFieldQueryMap=getFieldQueryMap;
			  getFieldQueryMap=getFieldQueryMap.split(',');
			  var requiredDatabase=getPropertyValue(tableName,fieldName,'required_in_table').toLowerCase();
			  if (getResultData!="")
			  {
				  getResultData=getResultData.split("~");
				 for(var i=0;i<getFieldQueryMap.length;i++)
				  {
					 var tableMapName=getTableName(getFieldQueryMap[i]);
					 var tableMapType=getPropertyValue(tableMapName,"",'type');
					// alert("getResultData[i]=")+getResultData[i];
					 var fieldValue=getResultData[i];
					 if(fieldValue=='null' || fieldValue==null)
					 {
						 fieldValue="";
					 }
					 if (tableMapType=='detail')
					 {
						gridNo=getGridNo(tableMapName);
						var curRowId=gridObjectArray[gridNo].getSelectedId();
						var curColNo=getColumnNo(gridObjectArray[gridNo],getFieldQueryMap[i]);
						gridObjectArray[gridNo].cells(curRowId,curColNo).setValue(fieldValue);
					 }
					 else
					 {  
					    document.getElementById(getFieldQueryMap[i]).value=fieldValue;
					 }
				  }
			  }
			  else if(requiredDatabase=='y')
			  {
				  fieldLabel=getPropertyValue(tableName,fieldName,'prompt_id');
				  fieldLabel=getLabel(fieldLabel);
				  flagAndFocusSet(tableType,fieldName,fieldLabel,"3006^","",1);
			      return false;
			  }
		 	}
         }
  }
  //window.status="end of function fieldExecuteQuery";
  return true;
}

function mapValues(queryString)
{
  //window.status="start function mapValues";
  var flag=0;
  if(queryString.indexOf('%')!=-1)
  {
	  queryString=queryString+" ";
	  var searchStr=",)(/ =+-' ";
  	  var tableNo=0;
	  while(bean[tableNo])
	  {
	   var tableNameInQuery=bean[tableNo];
	   var tableTypeInQuery=getPropertyValue(tableNameInQuery,"",'type').toLowerCase();
	   var fieldNo=0;
	   while(bean[tableNo+"*"+fieldNo])
	   {
		  var fieldNameInQuery=bean[tableNo+"*"+fieldNo];
		//  alert(fieldNameInQuery);
		  var fieldType=trim(getPropertyValue(tableNameInQuery,fieldNameInQuery,'datatype').toLowerCase());
		  var columnName=trim(getPropertyValue(tableNameInQuery,fieldNameInQuery,'column_nm').toLowerCase());
		  if(columnName!="")
		  {
			  for(var searchCnt=0;searchCnt<searchStr.length;searchCnt++)
			  {
			  		queryString=queryString.replace("%"+columnName+searchStr.charAt(searchCnt),"%"+fieldNameInQuery+searchStr.charAt(searchCnt));
			  }
		  }
		  var fieldValue='';
		  if(queryString.toLowerCase().indexOf("%"+fieldNameInQuery.toLowerCase())!=-1 )
		  {
			if(tableTypeInQuery=='master')
			{
			 fieldValue=document.getElementById(fieldNameInQuery).value;
			}
			else if (tableTypeInQuery=='detail')
			{
			// alert("tableNameInQuery="+tableNameInQuery);
				 gridNo=getGridNo(tableNameInQuery);
				if(gridObjectArray[gridNo].getRowsNum()!=0)
				{
					 var curRowId=gridObjectArray[gridNo].getSelectedId();
					 var curColNo=getColumnNo(gridObjectArray[gridNo],fieldNameInQuery);
					 fieldValue=gridObjectArray[gridNo].cells(curRowId,curColNo).getValue();
				}
				else
				{
					fieldType='X';
					fieldValue="nvl('',"+fieldNameInQuery+")";
				}
			}
			if(fieldValue=="" && ("int,float,number,real".indexOf(fieldType)!=-1))
			{
				fieldValue=null;
			}
			if (fieldType=='date' || fieldType =='d')
			{
				  fieldValue=" to_date('"+fieldValue+"','dd/mm/yyyy') ";
			}
			else if (fieldType.indexOf("char")!=-1)
			{
				  fieldValue=" '"+fieldValue+"' ";
			}
		  	for(var searchCnt=0;searchCnt<searchStr.length;searchCnt++)
		  	{
			
				while(queryString.toLowerCase().indexOf("%"+fieldNameInQuery+searchStr.charAt(searchCnt).toLowerCase())!=-1)
				{
			  	 queryString=queryString.replace("%"+fieldNameInQuery+searchStr.charAt(searchCnt),fieldValue+searchStr.charAt(searchCnt));
				 queryString=queryString.replace("= ''"," is null ");
				 queryString=queryString.replace("'' ="," is null ");
				}
			}
		  }
		  if(queryString.indexOf("%")==-1)
		  {
			  flag=1;
			  break;
		  }
		  fieldNo++;
	   }
	   if(flag==1)
	   {
	   	break;
	   }
	   tableNo++;
	  }
  }
 // window.status="end function mapValues";	      
  return queryString;
}

/*	

   tbnm    - table name 
   fldName - field name
   jspName - jsp file name for execute query it should be compulsory "exeLoadData.jsp"
   lovflg  - n

   if table given but field name values is nill then xml name return.
   if table and field name given then return value string in value1~value2... this format.
	
	
*/
function newExecuteQuery(tbnm1,fldName,jspName,lovflg,module,tableType,queryString)	
{
	var frmjsp=formObject.id+".jsp";
	var frmtitle="menu";
	var entryby="LIST";
	try
	{
		frmtitle=document.getElementById("frm_name").value;
		entryby=document.getElementById("entryby").value;
	}catch(e){};
	excuteQueryNew(tbnm1,fldName,jspName,lovflg,module,tableType,queryString,setZeroValueFlag,frmjsp,frmtitle,entryby);
//	setZeroValueFlag="n";
}
function excuteQueryNew(tbnm1,fldName,jspName,lovflg,module,tableType,queryString,setZeroValueFlag,frmjsp,frmtitle,entryby)
{
  // window.status="start of function newExecuteQuery";
   if(fldName=="nill")
   {
	 progress();
   }
	queryString=mapValues(queryString);		
//alert(queryString);
    //window.status="start of function tableName="+tbnm1+" fldName="+fldName+" newExecuteQuery =="+queryString;
	baseurl=documentUrl;
	baseurl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";
	frm=document.forms;
	res = null;
	glb_lov = lovflg;
	if(lovflg == "y")
	{
		fname = fldName;
		fldName = "nill";
	}
	else if(lovflg == "t")
	{
		fname = 'tree';
	}
	else
	{
		if(isBlank(module))
		{
			fname=frm[0].id;
		}
		else if (module=="QUERY")
		{
			fname="../QUERY/"+module+"/"+queryCode;
		}
		else if (module=="REPORT")
		{
			fname="../REPORT/"+module+"/"+queryCode;
		}
		else
		{
			try
			{
				fname=module+"//"+frm[0].id;
			}
			catch(e)
			{
				fname=documentUrl;
				fname=fname.substring(fname.lastIndexOf("/")+1);
			}
		}
	}
	tbnm = tbnm1;
	var fld = fldName;
	var sessionid_val ="";
	try
	{
		sessionid_val = document.getElementById("sessionid").value; 
	}catch(e){}
	while(queryString.indexOf("=")!=-1)
	{
	  queryString=queryString.replace("=","~");
	}
	while(queryString.indexOf("+")!=-1)
	{
	  queryString=queryString.replace("+","@@");
	}
	if((jspName=="jsplib/exeLoadData.jsp" || jspName=="jsplib//exeLoadData.jsp") && lovflg!="t")
	{
		
		url=baseurl+"jsplib/createXml.jsp"+"?fname="+fname+"&tbnm="+tbnm+"&fldnm="+fld+"&lovflg="+lovflg+"&bsurl="+baseurl
		url=url+"&sessionid="+sessionid_val+"&tableType="+tableType+"&queryString="+encodeURIComponent(queryString)+"&setZeroValueFlag="+setZeroValueFlag;
		url=url+"&frmjsp="+frmjsp+"&frmtitle="+frmtitle+"&entryby="+entryby;
	}
	else
	{
		url=baseurl+jspName+"?fname="+fname+"&tbnm="+tbnm+"&fldnm="+fld+"&lovflg="+lovflg+"&bsurl="+baseurl+"&sessionid="+sessionid_val+"&tableType="+tableType+"&queryString="+encodeURIComponent(queryString);
	}
	var jsp=url.split('?');
//	alert(url);
	//alert(jsp[0]+"=="+jsp[1]);
	if (window.XMLHttpRequest)
	{
//		alert("in window.XMLHttpRequest ");
		req = new XMLHttpRequest();
		req.onreadystatechange = processReqChange;
		try
		{
			req.open("GET", url, false);
			req.send(null);
		}catch(e)
		{
			req.open("GET",jsp[0],false);
			req.setRequestHeader("Content-type","application/x-www-form-urlencoded");
			req.send(jsp[1]);
		}
	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
//		alert("in Microsoft.XMLHTTP ");
		if (req)
		{
			req.onreadystatechange = processReqChange;
			try
			{
				req.open("GET",jsp[0],false);
				req.setRequestHeader("Content-type","application/x-www-form-urlencoded");
				req.send(jsp[1]);
			}catch(e)
			{
				req.open("GET", url, false);
				req.send(null);
			}
		}
	}
	//window.status="end of function newExecuteQuery =="+queryString;
}

// call exeucute for all program

function commonExecute(res)
{

  //window.status="start of function commonExecute";
//  alert(""+res);
  var xmlNm = trim(res);
  xmlNm=xmlNm.split("#");
  getResultData=xmlNm[1];
  getResultRowData=res;
  var exce="";
  getExp="";
  try
  {
  	exce=xmlNm[1].toUpperCase();
  }catch(e){xmlNm[1]=res.toUpperCase();}
  if((exce.indexOf("JAVA.LANG.")!=-1 || exce.indexOf("JAVA.SQL.")!=-1) && exce.indexOf("EXCEPTION")!=-1) //&& requiredDatabase=='y')
  {
    getExp=xmlNm[1];
	valStr ="";
	getResultData="";
	getResultRowData="";
   }
   else
   {
     var tableNo=0;
	 /*if(isBlank(xmlNm[1]))
	 {
	 	if(!authChecking('N'))
		{
			return false;
		}
	 }*/
     while(bean[tableNo])
     {
       var tableName=bean[tableNo];
	   var tableType=getPropertyValue(tableName,"","type");
	   var tableNameStr=tableName+"_"+tableType+"_";
	    if(xmlNm[1].indexOf(tableNameStr)==0 && !authChecking('O'))
		{
			validFieldFlag=1;
			validFlag=1;
			return false;
		}
		var authStr=getAuthStr().toUpperCase();
		if(authStr.indexOf('D')==-1)
		{
			setPropertyValue(tableName,"","deleteAllow","n");
		}
		else
		{
			var deleteValidateQuery=getPropertyValue(tableName,"","deleteValidateQuery");
			if(!isBlank(deleteValidateQuery))
			{
				setPropertyValue(tableName,"","deleteAllow","y");
			}
			else
			{
				setPropertyValue(tableName,"","deleteAllow","n");
			}
		}
       if(xmlNm[1].indexOf(tableNameStr)==0)
       {
          if(tableType=="detail")
          {
             var gridNo=getGridNo(tableName);
			 gridObj=gridObjectArray[gridNo];
             exeQryFlag=1;
             SetVal(formObject,xmlNm[1],gridObjectArray[gridNo]);
             setFontGridCodeField(gridObj,'e');
             break;
          }
          else
          {
             exeQryFlag=1;
             SetVal(formObject,xmlNm[1],null);
             break;
          }
       }
       tableNo++;
     }
   }
  // window.status="end of function commonExecute";
   return true;
}

function generateSaveText()
{
	   execute_qry_flg=exeQryFlag;
	   var path = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	   var fileName=path+"/config/"+moduleName+"/"+formObject.name+"_update.txt"; // load update file
	   loadXmlContent(fileName);
	   fileName=path+"/config/"+moduleName+"/"+formObject.name+"_delete.txt"; // load delete file
	   loadXmlContent(fileName);
	   fileName=path+"/config/"+moduleName+"/"+formObject.name+"_insert.txt"; // load insert file
	   loadXmlContent(fileName);
		return true;
}
function generateSaveData()
{
		var datetime= getDateTime("TODAY");
		var new_random = Math.random();
		new_random = Math.round(new_random*10000);
		var save_xml_name = "Save_"+formObject.id + "_" + new_random + "_" + datetime + ".XML";
		document.getElementById("hid_saveall_str").value =save_xml_name;
//		var hidas = document.getElementById("hid_all_str").value; 
//	hidas = hidas + "$" + "hid_saveall_str";
		var noofseq = 0;
		fromSave=1;
		var beforSave=doOnBeforeSave();
		return true;	
}

function createHiddenTable()
{
       //window.status="start of function create_hidden_fields ";
	noseq = 0;
	var all_seq_str = "";
	var seqflg = 0;
	var all_save_str="hid_all_str";
	var newobj = document.getElementById("hidden_tab").insertRow(-1);
	var objCell = newobj.insertCell(-1);
	objCell.innerHTML = "<input name="+all_save_str+" type='hidden' id="+all_save_str+" >";      	

	var insrt_str = "hid_saveall_str";
	var newobj = document.getElementById("hidden_tab").insertRow(-1);
	var objCell = newobj.insertCell(-1);
	objCell.innerHTML = "<input name="+insrt_str+" type='hidden' id="+insrt_str+" >";   	

	var hid_documentUrl = "hid_documentUrl";
	var newobj = document.getElementById("hidden_tab").insertRow(-1);
	var objCell = newobj.insertCell(-1);
	objCell.innerHTML = "<input name="+hid_documentUrl+" type='hidden' id="+hid_documentUrl+" value='"+documentUrl+"'>";   	

	var hid_saveWith = "hid_saveWith";
	var newobj = document.getElementById("hidden_tab").insertRow(-1);
	var objCell = newobj.insertCell(-1);
	objCell.innerHTML = "<input name="+hid_saveWith+" type='hidden' id="+hid_saveWith+" >";   	
	
	/*while(seq_bean[noseq])
	{
		
		var new_seq_str = "hid_seq_"+seq_bean[noseq];

		all_seq_str = all_seq_str + "," + new_seq_str;
		var newobj = document.getElementById("hidden_tab").insertRow(-1);
		var objCell = newobj.insertCell(-1);
		objCell.innerHTML = "<input name="+new_seq_str+" type='hidden' id="+new_seq_str+" >";      	
		seqflg = 1;
		noseq++;
	}*/
	//window.status="end of function create_hidden_fields ";
}

function doOnSave()
{
  // window.status="start function doOnSave "+(new Date()).getTime();
   progress();
   document.getElementById("hid_all_str").value="";
   document.getElementById("modtrace_gen").value="";
//	   createHiddenTable();

   saveFieldQuery=1;
   var modifyAllow=modifyEntry();
   if (modifyAllow)
   {
	   saveWith="";
	   showTreeOnSave=1;
//      window.status="start function doOnSave "+(new Date()).getTime();
		 if(showAlert("1501^","","",2))
		 {
			// alert("in");
		    var saveFlag=commonSaveFun("S");
			//alert(saveFlag);
		    if(saveFlag)
		    {
				dummyInsDel();
				generateSaveData()
				dummyInsDel();
				//alert("after");
				if(saveWith!="")
				{
					var withStr="Record Save With";
					if(localeName!="english")
					{
						withStr=getDictLabels(withStr);
					}
					saveWith=withStr+saveWith;
				}
				else
				{
					saveWith="Record Saved";
				}
				document.getElementById("hid_saveWith").value=saveWith;
				//alert(" formObject.id : "+formObject.id);
				//alert(saveWith+" hid_all_str : "+document.getElementById("hid_all_str").value);
				dummyInsDel();
				doOnAfterSave();
				dummyInsDel();

				var path = documentUrl.substring(0,documentUrl.indexOf(projectName)+projectNameLength)+"/";
				var formurl="";
				if(callfrom=="X")
				{
					formurl=path+moduleName+"/jspservlet/"+formObject.id+".jsp";
				}
				else
				{
					formurl=path+"GEN/jspservlet/authority_stack.jsp";
				}
				document.getElementById("docUrl").value=formurl;
				formObject.submit();		
				return true;
		    }
		 }
		else
		{
		  showTreeOnSave=0;
		  chkFlag=1;

		  return false;
		}
	}
	return false;
}
//frm -> R from  Save and Resume button click and S from Save button click
function commonSaveFun(frm)
{
	generateSaveText();
	var tableCount=0;
	var formValidFlag=0;
	if(exeQryFlag==0)
	{
		setSequence("S");
	}
	while(bean[tableCount])
	{
		var tableName=bean[tableCount];
		var dataBaseBlock=getPropertyValue(tableName,'',"database_block").toLowerCase();
		var tableType=getPropertyValue(tableName,'',"type").toLowerCase();
		var fieldCount=0;
		var insertStrArray=insertArray[tableCount];
		var updateStrArray=updateArray[tableCount];
		var deleteStrArray=deleteArray[tableCount];
		var insertFlag=0;
		var updateFlag=0;
		var deleteFlag=0;
		var noOfRows=0;
		var gridObject="";
		if(dataBaseBlock=="y")
		{
			if(tableType=="detail")
			{
				gridObject=getGridObject(tableName);
				noOfRows=gridObject.getRowsNum()-1;
			}//end of tableType if  
			else if(tableType=="master")
			{
				if(exeQryFlag==0)
				{
					insertFlag=1;
				}
				else
				{
					updateFlag=1;
				}
			}
			//alert(tableName+"-"+noOfRows);
			for(var rowno=0;rowno<=noOfRows;rowno++)
			{
				fieldCount=0;
				insertStrArray=insertArray[tableCount];
				updateStrArray=updateArray[tableCount];
				deleteStrArray=deleteArray[tableCount];
				while(bean[tableCount+"*"+fieldCount])
				{
					var fieldName=bean[tableCount+"*"+fieldCount];
					var fieldValue="";
					var saveReq=getPropertyValue(tableName,fieldName,"save_required").toLowerCase();
					var pkFields=getPropertyValue(tableName,"","primary_key_fields");
					var columnName=getPropertyValue(tableName,fieldName,"column_nm").toLowerCase();
					if(saveReq=="y")
					{
						var fieldDataType=getPropertyValue(tableName,fieldName,"datatype").toLowerCase();
						if(tableType=="master")
						{
							try
							{
								//alert(fieldName);
								fieldValue=document.getElementById(fieldName).value;
							}catch(e){ alert(fieldName);}
							if(pkFields.indexOf(fieldName)!=-1)
							{
							   saveWith=saveWith+"-"+fieldValue;
							}
							var itemId=document.getElementById(fieldName);
							if(itemId.type=="checkbox")
							{
								if(itemId.checked)
								{
									fieldValue="Y";
								}
								else
								{
									fieldValue="N";
								}
							}
						}
						else if(tableType=="detail")
						{
							var  rowId=gridObject.getRowId(rowno);
							if(frm=="S")
							{
								gridObject.selectRow(gridObject.getRowIndex(rowId),true);
							}
							var lastVal=gridObject.cells(rowId,gridObject.getColumnCount()-1).getValue();
							fieldValue=gridObject.cells(rowId,getColumnNo(gridObject,fieldName)).getValue();
							var columnType=getPropertyValue(tableName,fieldName,"column_type").toLowerCase();
							if(columnType=="ch")
							{
								if(fieldValue=="0")
								{
									fieldValue="N";
								}
								else
								{
									fieldValue="Y";
								}
							}
							//alert(fieldName+"==="+lastVal);
							if(lastVal==0)
							{
								insertFlag=1;
							}
							else if(lastVal.indexOf("-1")!=-1)
							{
								deleteFlag=1;
							}
							else// if(lastVal.indexOf("~U~")!=-1)
							{
								updateFlag=1;
							}
						}
						if(frm=="S")
						{
							//alert("tableType="+tableType+" tableName="+tableName+" fieldName="+fieldName+" fieldValue="+fieldValue+" fieldCount = "+fieldCount);
							var saveFlag=saveValidation(tableType,tableName,fieldName,fieldValue,fieldCount);
							//alert(saveFlag);
							if(!saveFlag)
							{
								return false;
							}
						}
						if(frm=="S" && exeQryFlag==1)
						{
							var modification_trace_required=getPropertyValue(tableName,fieldName,"modification_trace_required").toLowerCase();
							//alert(" modification_trace_required : "+modification_trace_required);
							if(modification_trace_required=="y")
							{
								modificationTrace(tableName,columnName,fieldValue,fieldDataType);
							}
						}
						fieldValue=create_valid_str(fieldDataType,fieldValue);
						fieldName="%"+columnName+" ";
						fieldValue=fieldValue+" "
						if(insertFlag==1)
						{
							//alert(fieldValue+"=="+fieldName);
							while(insertStrArray.indexOf(fieldName)!=-1)
							{
								insertStrArray=insertStrArray.replace(fieldName,fieldValue);
							}
						}
						else if (updateFlag==1)
						{
							while(updateStrArray.indexOf(fieldName)!=-1)
							{
								updateStrArray=updateStrArray.replace(fieldName,fieldValue);
								updateStrArray=updateStrArray.replace("=null "," is null ");
							}
						}
						else if (deleteFlag==1)
						{
							while(deleteStrArray.indexOf(fieldName)!=-1)
							{
								deleteStrArray=deleteStrArray.replace(fieldName,fieldValue);
								deleteStrArray=deleteStrArray.replace("=null "," is null ");
							}
						}
					}//if end save required
					
					fieldCount++;
				 }//while end of field count
				 //alert(tableName+"==="+insertFlag+"===="+updateFlag+"===="+deleteFlag);
				 var insUpdDel="";
				 if(insertFlag==1)
				 {
					insUpdDel=insertStrArray;
				 }
				 else if(updateFlag==1)
				 {
					insUpdDel=updateStrArray;
				 }
				 else if(deleteFlag==1)
				 {

					insUpdDel=deleteStrArray;
				 }
			 //alert(insUpdDel+"insertFlag ="+insertFlag+"===updateFlag==="+updateFlag+"==deleteFlag=="+deleteFlag+"===");
				 if(insUpdDel!="")
				 {
					if(frm=='R')
					{
						newExecuteQuery("test","test","jsplib/exeLoadData.jsp","n",moduleName,'master',insUpdDel);
						if(isBlank(getResultData))
						{
							alert("Error In Save");
						}
						else
						{
							if(tableType=="detail")
							{
								var lastVal=gridObject.cells(rowId,gridObject.getColumnCount()-1).getValue()
								if (lastVal==0)
								{
									gridObject.cells(rowId,gridObject.getColumnCount()-1).setValue(rowId);
								}
							}
							
						}
					}
					else if(frm=='S')
					{
						document.getElementById("hid_all_str").value=document.getElementById("hid_all_str").value+insUpdDel+"###";
					}
				 }
				insertFlag=0;
				updateFlag=0;
				deleteFlag=0;
			}//end of number record for loop
		}//end of databaseblock if
	tableCount++;
	}//end of table count while 
	if(frm=='R')
	{
		exeQryFlag=1;
		try
		{
			document.getElementById(curE).focus();
		}
		catch(e)
		{
			gridObject.selectCell(gridObject.getSelectedId(),getColumnNo(gridObject,curE),false,false,true);
		}
	}
//	alert(" hid_all_str "+document.getElementById("hid_all_str").value);
	return true;
}

function saveValidation(tableType,tableName,fieldName,fieldValue,fieldCount)
{
	var required=getPropertyValue(tableName,fieldName,"required").toLowerCase();
    var promtIdValue=getPropertyValue(tableName,fieldName,"prompt_id");
	var validationCheck=getPropertyValue(tableName,"","validationSave").toLowerCase();
    var fieldLabel="";
	var valid=true;
	var fieldType="";
	var fieldObj="";
	var gridObject="";
	saveFieldQuery=0;
	validFieldFlag=0;
	validFlag=0;
	if(tableType=="master")
	{
		fieldObj=document.getElementById(fieldName);
		fieldType=fieldObj.type;
    	fieldLabel=getLabel(promtIdValue);
	}
	else if(tableType=="detail")
	{
			gridObject=getGridObject(tableName);
			fieldLabel=gridObject.getHeaderCol(fieldCount);
			if(gridObject.getColType(fieldCount)=="ro" || gridObject.getColWidth(fieldCount)==0 || gridObject.getColType(fieldCount)=="tree")
			{
				fieldType="hidden";
			}
	}
	if(fieldType=="hidden")
	{
		return true;
	}
	if(!isBlank(validationCheck) && validationCheck!="y")
	{
		if(required=="y" && isBlank(fieldValue))
		{
			flagAndFocusSet(tableType,fieldName,fieldLabel,"8^","",1);
			return false;
		}
	}
	else
	{
		if(tableType=="master" && valid)
		{
			valid=doOnFieldBlur(fieldObj);
			return valid;
		}
		else if(tableType=="detail" && valid)
		{
			var rowNo=gridObject.getRowIndex(gridObject.getSelectedId());
			if(gridObject.getRowsNum()>0)
			{
				valid=validate_grid(gridObject,rowNo,fieldCount,fieldName,fieldValue);
			}
			return valid;
		}
	}
	return valid;
}

function modificationTrace(tableName,fieldName,fieldNewValue,fieldDataType)
{
	var pkFields=getPropertyValue(tableName,"","primary_key_fields");
	pkFields=pkFields.split(",");
	var whereCond=" where ";
	for(var pkFieldsCnt=0;pkFieldsCnt<pkFields.length;pkFieldsCnt++)
	{
		if(whereCond==" where ")
		{
			whereCond=whereCond+pkFields[pkFieldsCnt]+"=%"+pkFields[pkFieldsCnt];
		}
		else
		{
			whereCond=whereCond+" and "+pkFields[pkFieldsCnt]+"=%"+pkFields[pkFieldsCnt];
		}
	}
	var selectQuery="select "+fieldName+" from "+tableName+whereCond;
	newExecuteQuery(tableName,fieldName,"jsplib/exeLoadData.jsp","n",moduleName,'master',selectQuery);
	//alert(" fieldOldValue : "+fieldOldValue+" fieldNewValue : "+fieldNewValue);
	var fieldOldValue=getResultData;
	if(fieldOldValue!=fieldNewValue)
	{
		var entryby=document.getElementById("entryby").value;
		var entrydate=document.getElementById("entrydate").value;
		var modtrace_val='INSERT INTO modtrace_gen ';
		modtrace_val=modtrace_val+' (mod_table,mod_field,mod_oldval,';
		modtrace_val=modtrace_val+' mod_newval,mod_entryby,mod_entrydate)';
		modtrace_val=modtrace_val+" values('"+tableName+"','"+fieldName+"'";
		modtrace_val=modtrace_val+","+create_valid_str(fieldDataType,fieldOldValue)+","+create_valid_str(fieldDataType,fieldNewValue)+",'"+entryby;
		modtrace_val=modtrace_val+"',to_date('"+entrydate+"','dd/mm/yyyy'))";
		var modtrace_itemVal=document.getElementById("modtrace_gen").value;
		document.getElementById("modtrace_gen").value=modtrace_itemVal+modtrace_val+"###";
		//alert(" modtrace_gen : "+document.getElementById("modtrace_gen").value);
	}
	return true;
}

function locReplace(formurl)
 {
//	 var url=documentUrl;
	 var query=location.search.substring(1);
	 if(query.length!=0)
	 {
   		var retval = window.showModalDialog(formurl,'',"dialogHeight: 100; dialogWidth: 100; edge:Sunken; center:yes; resizable:no; dialogStatus:no; scroll:no; ");
		//window.close();
	 }
	 else
	 {
	 	location.replace(formurl);
	 }
 }


// before this function calling change Show_Tree button value 
// set with showTreeOnDiv(treeValueStr,treeQuery,divObj) 
function showTreeOnDiv(treeValueStr,treeQuery,divObj)
{
    executeQuery(treeValueStr,treeQuery,"nill","jsplib//loadData.jsp","t");
	//alert(getResultData);
    if(getResultData!="")
	{
		baseurl=document.URL;
		try{
			divObj.setOnDblClickHandler(doOnRowSelect);
		}catch(e){}
		var treeFile = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"/config/TREE/tree.xml";
		var filePath=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"/config/tempxml/";
		treeFileName=filePath+getResultData;	
		try{
		divObj.deleteChildItems(divObj.rootId);	
		}catch(e){}
		//alert(treeFileName+"=="+divObj+"==="+divObj.id);
		//divObj.startFastOperations();		
		divObj.loadXML(treeFileName);
		//divObj.stopFastOperations();		
	}
}

function doOnRowSelect()
{
//		<tree>divid~treeQry~onitemcode~value of itemcode(abc,xyz) or null~mapvalues list(1,2) or null~validate string or null</tree>
try{
    var treeStr=getFormPropertyValue("tree");
	if(treeStr!=null)
	{
        var treeValueStr=treeStr.split("#");
        var treeValue=treeValueStr[0].split("~");
//		alert(treeValue+"=="+treeValue[4]);
		var treeMapValues=treeValue[4].split(",");
		var selItemText= this.getSelectedItemText();
		var selItemStr=selItemText;
		selItemText=selItemText.substring(1,selItemText.indexOf(')'));
	//	alert(selItemText+'-----'+commonTree.getParentId(commonTree.getSelectedItemId()));
		var prnt=this.getParentId(this.getSelectedItemId());
		if (prnt!=0)
		{
			var ppp = prnt.split("#");
			prnt = ppp[0];
		}
		if (prnt==0)
		{
		  prnt="";
		}
//		alert(selItemStr.indexOf(treeValue[5])+"==="+selItemStr+"==="+treeMapValues+treeValue[5]);
		if(selItemStr.indexOf(treeValue[5])!=-1 || treeValue[5]=='null')
		{
		  document.getElementById(treeMapValues[0]).value=selItemText;
		  document.getElementById(treeMapValues[0]).readOnly=false;
		  try
		  {
			  document.getElementById(treeMapValues[1]).value=prnt;
		  }catch(e){}
		  tableExecuteQuery();
		}
	}
}catch(e){}
//	exeQryFlag=1;
}

function doOnRowDbClick(rId,cInd)
{
//	alert(rId+"=="+cInd);
	try
	{
		extraDoOnRowDbClick(rId,cInd);
	}catch(e){}
	return true;
}

function setZeroValue(tableName)
{
        var gridNo=getGridNo(tableName);
        var gridObject=gridObjectArray[gridNo];
        var colNo = gridObject.getColumnCount()-1;
	    var totrowId=gridObject.getRowsNum();
        var primaryKeyFieldList=getPropertyValue(tableName,"","primary_key_fields").toLowerCase();
        primaryKeyFieldList=primaryKeyFieldList.split(",");
		for(var rowId=0;rowId<totrowId;rowId++)
		{
			 var columnNumber=getColumnNo(gridObject,primaryKeyFieldList[0]);
			 var lastCellVal=gridObject.cells(gridObject.getRowId(rowId),colNo).getValue();
			 primaryKeyFieldValue=gridObject.cells(gridObject.getRowId(rowId),columnNumber).getValue();
			 if(lastCellVal.indexOf("-1")==-1)
			 {
			   gridObject.cells(gridObject.getRowId(rowId),colNo).setValue(0);
			 }
		}
}

function setValueToAllRows(tableName,fieldName,assignValue)
{
        var gridNo=getGridNo(tableName);
        var gridObject=gridObjectArray[gridNo];
	    var totrowId=gridObject.getRowsNum();
		for(var rowId=0;rowId<totrowId;rowId++)
		{
			 var columnNumber=getColumnNo(gridObject,fieldName);
		     gridObject.cells(gridObject.getRowId(rowId),columnNumber).setValue(assignValue);
		}
}

function loadXmlFile(xmlFileName)
{
   //window.status = "Start of function loadXmlFile "+xmlFileName;
   var xmlFileObj;
  xmlFileDoc.async=false; 
   xmlFileDoc.onreadystatechange=verifyXml; 
   xmlFileDoc.load(xmlFileName);
   if(!window.ActiveXObject)
   {
	xmlFileDoc.onload=readXML;  
//        xmlFileDoc.preserveWhiteSpace=true;
   }
   xmlFileObj=xmlFileDoc.documentElement;
//  alert(xmlFileName+"==xmlFileObj==="+xmlFileObj);
  //window.status = "End of function loadXmlFile ";
  return xmlFileObj;
}


function readXML()
{
   //window.status = "in function readXML ";
//   alert(xmlFileDoc.documentElement.tagName);

	if (xmlFileDoc.documentElement.tagName == "") 
	{ 
        	//window.status = "End of function readXML with status = "+xmlFileDoc.state;
		return false; 
	} 
//alert(xmlFileDoc);
}

function verifyXml() 
{ 
//        window.status = "Start of function verifyXml with status = "+xmlFileDoc.readyState;
	// 0 Object is not initialized 
	// 1 Loading object is loading data 
	// 2 Loaded object has loaded data 
	// 3 Data from object can be worked with 
	// 4 Object completely initialized 
	if (xmlFileDoc.readyState != 4) 
	{ 
        	//window.status = "End of function verifyXml with status = "+xmlFileDoc.readyState;
		return false; 
	} 
}

function noOfTag(Obj)
{	
//   window.status = "start function noOfTag";
var len=0;
try
{
	if(browserName.indexOf(ieStr)!=-1)
	{
	  len=Obj.childNodes.length;
	}
	else
	{
	  len=Obj.childNodes.length;
          //len=parseInt(len/2);
	}
}
catch(e){}
//   window.status = "end function noOfTag";
return len;
}

function noOfFirstLevelTag(Obj,firstIndex)
{	
//   window.status = "start function noOfFirstLevelTag";
var len=0;
try
{
	if(browserName.indexOf(ieStr)!=-1)
	{
	  len=Obj.childNodes(firstIndex).childNodes.length;
	}
	else
	{

	 while(true)
	 {
	  firstIndex=getIndexNo(firstIndex);
	  len=Obj.childNodes[firstIndex].childNodes.length;
  	  if(len)
  	   {
	     //len=parseInt(len/2);
	     break;
	   }
	 }
   }
}catch(e){}
//   window.status = "end function noOfFirstLevelTag";
return len;
}

function firstLevelTagName(Obj,firstIndex)
{	
//   window.status = "start function firstLevelTagName";
var nameOfTag="";
try
{
if(browserName.indexOf(ieStr)!=-1)
{
  nameOfTag=Obj.childNodes(firstIndex).tagName;
}
else
{
  while(true)
  {
    firstIndex=getIndexNo(firstIndex);
    nameOfTag=Obj.childNodes[firstIndex].tagName;
    if(nameOfTag)
    {
      break;
    }
 }
}
}catch(e){}
//   window.status = "end function firstLevelTagName";
return nameOfTag;
}

function firstLevelNodeText(Obj,firstIndex,attributeName)
{	
//   window.status = "start function firstLevelNodeText";
 var textOfNode="";
try
{
if(browserName.indexOf(ieStr)!=-1)
 {
	if(attributeName.toLowerCase()=='null')
	{
	  textOfNode=Obj.childNodes(firstIndex).firstChild.text;
	}
	else
	{
	  textOfNode=Obj.childNodes(firstIndex).getAttribute(attributeName);
	}
 }	
 else
 {
  while(true)
  {
	firstIndex=getIndexNo(firstIndex);
	if(attributeName.toLowerCase()=='null')
	{
		textOfNode=Obj.childNodes[firstIndex].textContent;		  
	}
	else
	{
	  textOfNode=Obj.childNodes[firstIndex].attributes.getNamedItem(attributeName).nodeValue;
	}
	if(textOfNode!="")
	{
//	  alert(textOfNode+"====="+firstIndex);	  
	  break;
	}
  }
 }
}catch(e){}
//	alert(attributeName+"==="+textOfNode+"==="+firstIndex);
//   window.status = "end function firstLevelNodeText";
return textOfNode;
}

function noOfSecondLevelTag(Obj,firstIndex,secondIndex)
{	
//   window.status = "start function noOfSecondLevelTag";
var len=0;
try
{
	if(browserName.indexOf(ieStr)!=-1)
	{
	  len=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes.length;
	}
	else
	{
	  firstIndex=getIndexNo(firstIndex);
	  while(true)
	  {
	   secondIndex=getIndexNo(secondIndex);
	   len=Obj.childNodes[firstIndex].childNodes[secondIndex].childNodes.length;
  	   if(len)
  	   {
//	     len=parseInt(len/2);
	     break;
	   }
	 }
	}
}catch(e){}
//   window.status = "end function noOfSecondLevelTag";
return len;
}

function secondLevelTagName(Obj,firstIndex,secondIndex)
{	
//   window.status = "start function secondLevelTagName";
var nameOfTag="";
try
{
	if(browserName.indexOf(ieStr)!=-1)
	{
	  nameOfTag=Obj.childNodes(firstIndex).childNodes(secondIndex).tagName;
	}
	else
	{
	  
	  firstIndex=getIndexNo(firstIndex);
	  while(true)
	  {
	    secondIndex=getIndexNo(secondIndex);
	    nameOfTag=Obj.childNodes[firstIndex].childNodes[secondIndex].tagName;
	    if(nameOfTag)
	    {
	      //alert("index "+secondIndex+"==nameOfTag=="+nameOfTag+"==in secondLevelTagName");
	      break;
	    }
	  }
	}
}catch(e){}
//   window.status = "end function secondLevelTagName";
return nameOfTag;
}

function secondLevelNodeText(Obj,firstIndex,secondIndex,attributeName)
{	
//   window.status = "start function secondLevelNodeText";
var textOfNode="";
try
{
    if(browserName.indexOf(ieStr)!=-1)
    {
		if(attributeName.toLowerCase()=='null')
		{
		  textOfNode=Obj.childNodes(firstIndex).childNodes(secondIndex).firstChild.text;
		}
		else
		{
		  textOfNode=Obj.childNodes(firstIndex).childNodes(secondIndex).getAttribute(attributeName);
		}
    }
    else
    {
          firstIndex=getIndexNo(firstIndex);
        while(true)
        {
          secondIndex=getIndexNo(secondIndex);
	  if(attributeName.toLowerCase()=='null')
	  {
	    textOfNode=Obj.childNodes[firstIndex].childNodes[secondIndex].textContent;
	  }
	  else
	  {
	    textOfNode=Obj.childNodes[firstIndex].childNodes[secondIndex].attributes.getNamedItem(attributeName).nodeValue;
          }
 //         var textOfNodeArray='#'+textOfNode+'#';
 //         textofNode=textOfNodeArray[1];
	  if(textOfNode!="")
	  {
//	    alert(attributeName+"==secondLevelNodeText=="+textOfNode+"==break");
	   break;
	  }

        }
    }
}catch(e){}
//alert(attributeName+"==secondLevelNodeText=="+textOfNode);
//   window.status = "end function secondLevelNodeText";
return textOfNode;
}

function noOfThirdLevelTag(Obj,firstIndex,secondIndex,thirdIndex)
{	
//   window.status = "start function noOfThirdLevelTag";
var len=0;
try
{
	if(browserName.indexOf(ieStr)!=-1)
	{
	  len=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).childNodes.length;
	}
	else
	{
	  firstIndex=getIndexNo(firstIndex);
	  secondIndex=getIndexNo(secondIndex);
	  while(true)
	  {
	   thirdIndex=getIndexNo(thirdIndex);
 	   len=Obj.childNodes[firstIndex].childNodes[secondIndex].childNodes[thirdIndex].childNodes.length;
 	   if(len)
 	   {
//	    len=parseInt(len/2);
	    break;
	   }
	  }
	}
}catch(e){}
//alert("len==="+len);
//   window.status = "end function noOfThirdLevelTag";
return len;
}

function thirdLevelTagName(Obj,firstIndex,secondIndex,thirdIndex)
{	
//   window.status = "start function thirdLevelTagName";
 var nameOfTag="";
 try
 {
	if(browserName.indexOf(ieStr)!=-1)
	{
	  nameOfTag=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).tagName;
	}
	else
	{
	  firstIndex=getIndexNo(firstIndex);
	  secondIndex=getIndexNo(secondIndex);
	  while(true)
	  {
	  secondIndex=getIndexNo(secondIndex);
	  	thirdIndex=getIndexNo(thirdIndex);
	  	nameOfTag=Obj.childNodes[firstIndex].childNodes[secondIndex].childNodes[thirdIndex].tagName;
		  if(nameOfTag)
		  {
		   //alert(nameOfTag+"third name of tag in break");
		   break;
		  }
	  }
	}
}catch(e){}
//   window.status = "end function thirdLevelTagName";
return nameOfTag;
}

function thirdLevelNodeText(Obj,firstIndex,secondIndex,thirdIndex,attributeName)
{	
//   window.status = "start function thirdLevelNodeText";
var textOfNode="";
try
{
if(browserName.indexOf(ieStr)!=-1)
{
	if(attributeName.toLowerCase()=='null')
	{
	  textOfNode=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).firstChild.text;
	}
	else
	{
	  textOfNode=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).getAttribute(attributeName);
	}
}
else
{
  firstIndex=getIndexNo(firstIndex);
  secondIndex=getIndexNo(secondIndex);
  while(true)
  {
	thirdIndex=getIndexNo(thirdIndex);
	if(attributeName.toLowerCase()=='null')
	{
	  textOfNode=Obj.childNodes[firstIndex].childNodes[secondIndex].childNodes[thirdIndex].textContent;
	}
	else
	{
	   textOfNode=Obj.childNodes[firstIndex].childNodes[secondIndex].childNodes[thirdIndex].attributes.getNamedItem(attributeName).nodeValue;
	}
	if(textOfNode!="")
	{
	  break;
	}
  }
}
}catch(e){}
//   window.status = "end function thirdLevelNodeText";
return textOfNode;
}

function noOfForthLevelTag(Obj,firstIndex,secondIndex,thirdIndex,forthIndex)
{	
//   window.status = "start function noOfForthLevelTag";
 var len=0;
 try
 {
	if(browserName.indexOf(ieStr)!=-1)
	{
	  len=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).childNodes(forthIndex).childNodes.length;
	}
	else
	{
	  firstIndex=getIndexNo(firstIndex);
	  secondIndex=getIndexNo(secondIndex);
	  thirdIndex=getIndexNo(thirdIndex);
	  while(true)
	  {
	    forthIndex=getIndexNo(forthIndex);
  	    len=Obj.childNodes[firstIndex].childNodes[secondIndex].childNodes[thirdIndex].childNodes[forthIndex].childNodes.length;

  	    if(len)
  	    {
//	     len=parseInt(len/2);
	     break;
	    }
	  }
	}
}catch(e){}
//   window.status = "end function noOfForthLevelTag";
return len;
}

function forthLevelTagName(Obj,firstIndex,secondIndex,thirdIndex,forthIndex)
{	
//   window.status = "start function forthLevelTagName";
 var nameOfTag="";
 try

 {

	if(browserName.indexOf(ieStr)!=-1)
	{
	  nameOfTag=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).childNodes(forthIndex).tagName;
	}
	else
	{
	  firstIndex=getIndexNo(firstIndex);
	  secondIndex=getIndexNo(secondIndex);
	  thirdIndex=getIndexNo(thirdIndex);
	  while(true)
	  {
		  forthIndex=getIndexNo(forthIndex);
		  nameOfTag=Obj.childNodes[firstIndex].childNodes[secondIndex].childNodes[thirdIndex].childNodes[forthIndex].tagName;
		  if(nameOfTag)
		  {
		   //alert(nameOfTag+"forthLevelTagName of tag in break");
		   break;
		  }
	  }
	}
 }catch(e){}
//   window.status = "end function forthLevelTagName";
 return nameOfTag;
}

function forthLevelNodeText(Obj,firstIndex,secondIndex,thirdIndex,forthIndex,attributeName)
{	
//   window.status = "start function forthLevelNodeText";
 var textOfNode="";
 try
 {
	if(browserName.indexOf(ieStr)!=-1)
	{
	     if(attributeName.toLowerCase()=='null')
	       {
		  textOfNode=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).childNodes(forthIndex).firstChild.text;
	       }
	    else
	      {
		  textOfNode=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).childNodes(forthIndex).getAttribute(attributeName);
	      }
	}
	else
	{
	    firstIndex=getIndexNo(firstIndex);
	    secondIndex=getIndexNo(secondIndex);
	    thirdIndex=getIndexNo(thirdIndex);
	  while(true)
	  {
	    forthIndex=getIndexNo(forthIndex);
	    if(attributeName.toLowerCase()=='null')
	      {
		  textOfNode=Obj.childNodes[firstIndex].childNodes[secondIndex].childNodes[thirdIndex].childNodes[forthIndex].textContent;
	      }
	    else
	      {
		  textOfNode=Obj.childNodes[firstIndex].childNodes[secondIndex].childNodes[thirdIndex].childNodes[forthIndex].attributes.getNamedItem(attributeName).nodeValue;
	      }
	   if(textOfNode!="")
	     {
	      //alert(textOfNode+"forthLevelNodeText in break");
	      break;
	     }
	  }
	}
}catch(e){}
//   window.status = "end function forthLevelNodeText";
return textOfNode;
}


function getIndexNo(index)
{
  if(index==0)
  {
    index=Number(index)+1;
  }  
  else
  {
    index=Number(index)+2;
  }
  return index;
}


function changeCssName()
{
	if(screen.width>=1280 && screen.height>=800)
	{
		var linkTag=document.getElementsByTagName('link');

		for(var cssCnt=0;cssCnt<linkTag.length;cssCnt++)
		{
		  var cssName=linkTag[cssCnt].getAttribute('href');
		  //window.status="change css "+cssName;
		  var cssFirstName=cssName.split(".css");
		  cssName=cssFirstName[0]+screen.width+'X'+screen.height+".css";
		  cssName=cssName.replace(cssFirstName[0]+".css",cssName);
		  linkTag[cssCnt].href=cssName;
		 }
	}
	return ;
}


// change width and height in .css files as per screen resoluation default 1024X768
function changeInCss(localeName)
{
       // window.status="start function changeInCss";
   var theRules = new Array();
   changeInFont(localeName);
	if(screen.width!=1024)// && screen.height!=768)
	{
/*	  var tagName='link,style';
	  var nameOfCss="";
	  tagName=tagName.split(',');
	  for(var tagCnt=0;tagCnt<tagName.length;tagCnt++)
	  {
        nameOfCss=document.getElementsByTagName(tagName[tagCnt]);
		for(var cssCnt=0;cssCnt<nameOfCss.length;cssCnt++)
		{
			if (document.styleSheets[cssCnt].cssRules) 
			{		
				theRules = document.styleSheets[cssCnt].cssRules; // ie	
			} 	
			else if (document.styleSheets[cssCnt].rules) 
			{		
				theRules = document.styleSheets[cssCnt].rules;	// firefox
			}	
			for (var n=0;n<theRules.length;n++)	
			{
        			//window.status="in function changeInCss n="+n;
        			try
        			{

				if(theRules[n].style.width!="")
				{
				  var widthValue=theRules[n].style.width;
				  theRules[n].style.width=createStyleStr(widthValue,'width');
				}
				if(theRules[n].style.height!="")
				{
				  var heightValue=theRules[n].style.height;
				  theRules[n].style.height=createStyleStr(heightValue,'height');
				}
				}catch(e){}

			}
		}
	   }*/
	   //changeInJsp();
	}
        //window.status="end function changeInCss";
        return ;
}

function changeInFont(localeName)
{
        //window.status="start function changeInFont";
	var theRules = new Array();	
	if(localeName!="english")
	{
	  var tagName='link,style'
	  tagName=tagName.split(',');
	  for(var tagCnt=0;tagCnt<tagName.length;tagCnt++)
	  {
		var nameOfCss=document.getElementsByTagName(tagName[tagCnt]);
		for(var cssCnt=0;cssCnt<nameOfCss.length;cssCnt++)
		{
			try
			{
			if (document.styleSheets[cssCnt].cssRules) 
			{		
				theRules = document.styleSheets[cssCnt].cssRules;	
			} 	
			else if (document.styleSheets[cssCnt].rules) 
			{		
				theRules = document.styleSheets[cssCnt].rules;	
			}	
			for (var n=0;n<theRules.length;n++)	
			{
        			//window.status="in function changeInFont n="+n;
					if(screen.width!=1024)// && screen.height!=768)
					{
						try
						{
							if(theRules[n].style.width!="")
							{
							  var widthValue=theRules[n].style.width;
							  theRules[n].style.width=createStyleStr(widthValue,'width');
							}
							if(theRules[n].style.height!="")
							{
							  var heightValue=theRules[n].style.height;
							  theRules[n].style.height=createStyleStr(heightValue,'height');
							}
						}catch(e){}
					}
        			try
        			{
				  if(theRules[n].style.fontFamily!="")
				  {
				    var fontFamily=getLocaleValues(localeName,"fontFamily");
				    var increaseFont=getLocaleValues(localeName,"increaseFontSize");
				    var decreaseFont=getLocaleValues(localeName,"decreaseFontSize");
				    if(fontFamily!="")
				    {
				      theRules[n].style.fontFamily=fontFamily;
				    }
				    //alert(increaseFont+"==="+decreaseFont);
				    if(increaseFont!="")
				    {
				      var fontSize=theRules[n].style.fontSize;
				      theRules[n].style.fontSize=createStyleStr(fontSize+"~"+increaseFont,'size');
				    }
				    if(decreaseFont!="")
				    {
				      var fontSize=theRules[n].style.fontSize;
				      decreaseFont=decreaseFont*-1;
				      theRules[n].style.fontSize=createStyleStr(fontSize+"~"+decreaseFont,'size');
				    }
				    if(theRules[n].style.fontSize!="")
				    {
				       localeFontSize=theRules[n].style.fontSize;
				    }
				  }
				}catch(e){}
			  }

			}catch(e){}
		  }
	    }
	}
        //window.status="end function changeInFont";
        return ;
}


// change width and height in .jsp files as per screen resoluation default 1024X768
function changeInJsp()
{
  //window.status="start changeInJsp function";
  var tagNames="body,form,tr,td";
  tagNames=tagNames.split(",");
  for(var tagNameCnt=0;tagNameCnt<tagNames.length;tagNameCnt++)
  {
	  var allTag="";
  	  allTag=document.all.tags(tagNames[tagNameCnt]);
	  for(var tagCnt=0;tagCnt<allTag.length;tagCnt++)
	  {
		  if(allTag[tagCnt].height)
		  {
		    var heightValue=allTag[tagCnt].height;
		    allTag[tagCnt].height=createStyleStr(heightValue,'height');
		  }
		  else if(allTag[tagCnt].style.height)
		  {
		    var heightValue=allTag[tagCnt].style.height;
		    allTag[tagCnt].style.height=createStyleStr(heightValue,'height');
		  }
		  if(allTag[tagCnt].width)
		  {
		    var widthValue=allTag[tagCnt].width;
		    allTag[tagCnt].width=createStyleStr(widthValue,'width');
		  }
		  else if(allTag[tagCnt].style.width)
		  {
		    var widthValue=allTag[tagCnt].style.width;
		    allTag[tagCnt].style.width=createStyleStr(widthValue,'width');
		  }
	  }
  }
  //window.status="end changeInJsp function";
  return ;
}


// create str of given value height or width with prefix (px or % or null)
function createStyleStr(styleVal,styleStr)
{
//  window.status="start createStyleStr function styleVal=="+styleVal+"==styleStr=="+styleStr;
   var defaultValue="";
   var screenValue="";
   var px="";
//   alert(screen.height+"==="+screen.width);
  if(styleStr.toLowerCase()=="width")
   {
      defaultValue=1024;
      screenValue=screen.width-125;
   }
   else if(styleStr.toLowerCase()=="height")
   {
      defaultValue=768;
      screenValue=screen.height;
   }
  if(styleVal.indexOf('px')!=-1)
   {
      styleVal=styleVal.replace("px",'');
      px="px";
   }
   else if(styleVal.indexOf('%')!=-1)
   {
      styleVal=styleVal.replace("%",'');
      px="%";
   }
   if(styleStr.toLowerCase()=="width" || styleStr.toLowerCase()=="height")
   {

      styleVal=(Number(styleVal)*Number(screenValue))/Number(defaultValue);
   }
   else
   {

     var styleValArray=styleVal.split("~");
     var styleValCal=0;
     for(var cnt=0;cnt<styleValArray.length;cnt++)
     {
       styleValCal=styleValCal+Number(styleValArray[cnt]);
     }
     styleVal=styleValCal;
   }
   styleVal=Number(styleVal)+px;
   //window.status="end createStyleStr function styleVal== "+styleVal;
   return styleVal;
}

// callLovHelp function is used for LOV call in List Item Style
function callLovHelp(lovQry,colhead,colwidth,lovfind)
{
	//window.status= "start of function callLovHelp";
	//alert("lovQry="+lovQry);
	//alert(lovquery);
	errorMessage="";
	var okLabel="Ok";
	var cancelLabel="Cancel";
	if(localeName!="english")
	{
		okLabel=getDictLabels('ok');
		if(okLabel=="")
		{
			okLabel="Ok";
		}
		cancelLabel=getDictLabels('cancel');
		if(cancelLabel=="")
		{
			cancelLabel="Cancel";
		}
	}
	while(lovQry.indexOf("=")!=-1)
	{
	  lovQry=lovQry.replace("=","~");
	}
	while(lovQry.indexOf("+")!=-1)
	{
	  lovQry=lovQry.replace("+","@");
	}

	var lovfile = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	lovfile = lovfile+"/jsplib/helpListRecord.jsp?colhead="+encodeURIComponent(colhead)+"&okLabel="+encodeURIComponent(okLabel)+"&cancelLabel="+encodeURIComponent(cancelLabel)+"&colwidth="+colwidth+"&selectLovQuery="+lovQry+"&lovFind="+lovfind;
	//alert(lovfile);
//	lovfile = lovfile+"/jsplib/helpRecord.jsp?colhead="+colhead+"&colwidth="+colwidth+"&selectLovQuery="+lovQry+"&lovFind="+lovfind;


	var retval = window.showModalDialog(lovfile,'',"dialogHeight:200px; dialogWidth:350px; dialogTop:10; dialogLeft:10; edge:Sunken; center:yes; resizable:yes; dialogStatus:yes; scroll:yes;");


	if(retval == null)			
	{
		var retvalstr = null;
	}
	else
		var retvalstr = retval.retstr;

	if(retvalstr != null)
	{
		var col_array = col_map_str.split(","); 

		var val_array = retvalstr.split(","); 
		if(gridentflg == 1 && col_array!="")
		{
			var grid_col_str = "";
			var grid_array = "";
			for(gt=0;gt<col_array.length;gt++)
			{
				//window.status= "in function callLovHelp and gt="+gt;
				for(gt1=0;gt1<gridcol_array.length;gt1++)
				{
					//window.status= "in function call_lov and gt1="+gt1;
					if(trim(gridcol_array[gt1]) == trim(col_array[gt]))
					{
						grid_col_str = grid_col_str + ","+gt1;
						break;
					}
				}
			}
			grid_col_str = grid_col_str.substring(1,grid_col_str.length);
			grid_array = grid_col_str.split(","); 
			for(al=0;al<col_array.length;al++)
			{
			 // window.status= "in function call_lov and al="+al;
//alert(glob_row+"===="+lov_grid_obj+"==="+val_array[al]+"==="+grid_array[al]);					

				try
				{
			    if (val_array[al]=='null')

				    val_array[al]="";
				lov_grid_obj.cells(glob_row,grid_array[al]).setValue(val_array[al]);
				if(al == 0)
					cellval = val_array[al];
				lov_grid_obj.editor.edit();
				}
				catch(e)
				{
				}
//				grd_cl_flg = 1; 
				if(Number(frameworkVersion)>0)
				{
				  grd_cl_flg = 0; 
				}
			}
		}
		else
		{
			for(al=0;al<col_array.length;al++)
			{
				//window.status= "in function callLovHelp and al="+al;
				try
				{


			 if (!val_array[al] || val_array[al]=='null' || val_array[al]=='')
				    val_array[al]="";
			 var fld_obj = document.getElementById(col_array[al]);
					if(fld_obj.type == "checkbox")
						fld_obj.checked = true;

					fld_obj.value = val_array[al];				
				}
				catch(e){}
			}
		}
	}
	key="";
	validFieldFlag=0;
	//window.status= "end of function callLovHelp";
}

// setIniIdValue function is used for create array of 'ini.xml' file 
function setIniIdValue()
{
	var rtstr="";
	var fl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
    var xmlIniName=fl+"/config/ini.xml";
	loadXmlContent(xmlIniName);
	var iniText=textFileContent.replace(/ini/g,'');
	var tagArray=iniText.split(">");
	var cnt=0;
	for(var i=2;i<tagArray.length-2;i++)
	{
		var nameOfTag=tagArray[i].split("<");
		nameOfTag=nameOfTag[1];
		i++;
		var textOfNode=tagArray[i].split("</");
		textOfNode=textOfNode[0];
		projectIni[cnt]=nameOfTag+"`"+textOfNode;
		//alert("nameOfTag :"+nameOfTag+" textOfNode: "+textOfNode);
		cnt++;
	}
	return projectIni;
}


// getIniIdValue function is used for get given tagId value from 'ini.xml' file array 
function getIniIdValue(tagId)
{
        var tagValue="";
	for(var idValuecnt=0;idValuecnt<projectIni.length;idValuecnt++)
	{
	    var tagArray=projectIni[idValuecnt].split("`");
		if(tagId.toUpperCase()==tagArray[0].toUpperCase())
		  {
			tagValue=tagArray[1];
		  }
	}
 	return tagValue;
}

function getFormTitle(id)
{
	var fl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	var titleFile=fl+"/config/"+getLocaleValues(localeName,'formTitleXml');
	xmlTitleObj=loadXmlFile(titleFile); 
	var noOfTags=noOfTag(xmlTitleObj);
	var cnt=0;
	for(var titleCnt=0;titleCnt<noOfTags;titleCnt++)
		{
		        var titleId=firstLevelNodeText(xmlTitleObj,titleCnt,"id");
		        var titleText=firstLevelNodeText(xmlTitleObj,titleCnt,'null');
		        if(titleId==id)
		        {
//		          localeTitleArray[cnt]=titleId+"`"+titleText
		          cnt++;
				  return titleText
				  
		        }
		}
}

// setLocaleValues function is used for create array of 'locale.xml' file e.g. localeid~dictionary~name of dictionary
function setLocaleValues()
{
	
	if(localeName!="english")
	{
		var fl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
		var localeFile=fl+"/config/"+"locale.xml";
		loadXmlContent(localeFile);
		var localeText=textFileContent.replace(/locales/g,'');
		var tagArray=locale.split(">");
		var cnt=0;
		var tagId="";
		for(var i=1;i<tagArray.length-2;i++)
		{
			if(tagArray[i].indexOf("<locale id=")!=-1)
			{
				tagId=tagArray[i].replace(/<locale id=/g,"");
				tagId=replace(/"/g,"");
			}
			else
			{
				var nameOfTag=tagArray[i].split("<");
				nameOfTag=nameOfTag[1];
				i++;
				var textOfTag=tagArray[i].split("</");
				textOfTag=textOfTag[0];
				localeArray[cnt]=tagId+"`"+nameOfTag+"`"+textOfTag;
	//			alert(tagId+"`"+nameOfTag+"`"+textOfTag);
			}
			cnt++;
		}
	}
	return localeArray;
}

// getLocaleValues function is used for get given locale of given tagId value from 'locale.xml' file array e.g. if tag is 'marathi' and tag id is 'dictionary' 
// then return 'marathi.xml'
function getLocaleValues(localeId,tagId)
{
/*	if(!localeId)
	{
		localeId="english"
	}*/
        var tagText="";
	for(var tagCnt=0;tagCnt<localeArray.length;tagCnt++)
	{
	    var tagArray=localeArray[tagCnt].split("`");
	    if(localeId.toLowerCase()==tagArray[0].toLowerCase() && tagId.toLowerCase()==tagArray[1].toLowerCase())
	      {
			tagText=tagArray[2];
	      }
	}
 	return tagText;
}

// setDictLabels and getDictLabels function is used for multilingual software. write tag 'localePromptId' in your programe XML
// 'localePromptId' is lable id in 'dictionaryname.xml'
// setDictLabels function is used for create array of 'dictionaryname.xml'(marathi.xml) file 
//e.g. lableid~label (userName~\u0064\u006D\u006E\u0061\u0048\u0024\u0056\u006D\u00A9\u0020\u0048\u0024\u006D\u006F\u0053\u003E)
function setDictLabels()
{
	var fl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	var dictFile=fl+"/config/"+getLocaleValues(localeName,'dictionary');
	xmlDictObj=loadXmlFile(dictFile); 
	var noOfTags=noOfTag(xmlDictObj);
	var cnt=0;
	for(var labelCnt=0;labelCnt<noOfTags;labelCnt++)
		{
		        var labelId=firstLevelNodeText(xmlDictObj,labelCnt,"id");
		        var labelText=firstLevelNodeText(xmlDictObj,labelCnt,'null');
		        if(labelId!="")
		        {
		          dictLabelArray[cnt]=labelId+"`"+unicodeToString(labelText)
		          cnt++;
		        }
		}
	return dictLabelArray;
}

// getDictLabels function is used for get given labelId value from 'dictionaryname.xml'(marathi.xml) file array e.g. if label is 'userCode' 
//then return '\u0064\u006D\u006E\u0061\u0048\u0024\u0056\u006D\u00A9\u0020\u0048\u0024\u006D\u006F\u0053\u003E'
function getDictLabels(labelId)
{
	try
	{
		var labelText="";
//		dictLabelArray[0]=decodeURIComponent(dictLabelArray[0]);
//		alert(dictLabelArray[0]);
		//alert(labelId+"==="+dictLabelArray[0].toLowerCase().indexOf("$"+labelId.toLowerCase()+"`"));

		if(dictLabelArray[0].toLowerCase().indexOf("$"+labelId.toLowerCase()+"`")!=1)
		{
			var tagArray=dictLabelArray[0].toLowerCase().split("$"+labelId.toLowerCase()+"`");
			tagArray=tagArray[1].split("`");
			labelText=tagArray[0];
		}
/*		if(decodeURIComponent(dictLabelArray[0]).toLowerCase().indexOf("$"+labelId.toLowerCase()+"#")!=1)
		{
			var tagArray=decodeURIComponent(dictLabelArray[0]).toLowerCase().split("$"+labelId.toLowerCase()+"#");
			tagArray=tagArray[1].split("#");
			labelText=tagArray[0];
		}*/
	}catch(e){}
/*	for(var labelCnt=0;labelCnt<dictLabelArray.length;labelCnt++)
	{
	//	alert("before");
	    var tagArray=dictLabelArray[labelCnt].split("`");
		//alert("after");
		//break;
		if(labelId.toUpperCase()==tagArray[0].toUpperCase())
		  {
			labelText=tagArray[1];
			//alert(tagArray[1]+" "+labelId);
		  }	
	}*/
	if(labelText=="`" || labelText=="undefined")
	{
		labelText="";
	}
 	return labelText;
}


// setLocaleTitles function is used for create array of 'localeFormTitle.xml'(marathiFormTitel.xml) file e.g. formid~formTitle (login~P`avaoSaIka)
function setLocaleTitles()
{
	var fl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	var titleFile=fl+"/config/"+getLocaleValues(localeName,'formTitleXml');
	xmlTitleObj=loadXmlFile(titleFile); 
	var noOfTags=noOfTag(xmlTitleObj);
	var cnt=0;
	for(var titleCnt=0;titleCnt<noOfTags;titleCnt++)
		{
		        var titleId=firstLevelNodeText(xmlTitleObj,titleCnt,"id");
		        var titleText=firstLevelNodeText(xmlTitleObj,titleCnt,'null');
//		        if(titleId==formObject.name)
		        {
		          localeTitleArray[cnt]=titleId+"`"+titleText
		          cnt++;
		        }
		}
   return localeTitleArray;
}

// getLocaleTitles function is used for get given formId value from 'localeFormTitle.xml'(marathiFormTitel.xml) file array e.g. if formTitle is 'login' 
//then return '\u00E0\u0064\u006F\u007B\u0065\u0048\u0024\u006D'
function getLocaleTitles(titleId)
{
    var titleText="";
	for(var titleCnt=0;titleCnt<localeTitleArray.length;titleCnt++)
	{
	    var tagArray=localeTitleArray[titleCnt].split("`");
		
		/*if(titleId=="stud_reg")
		{
			alert(titleId+"==="+tagArray[0]+"==="+tagArray[1]);
		}*/
		if(titleId.toUpperCase()==tagArray[0].toUpperCase())
		  {
			titleText=tagArray[1];
			break;
		  }
	}
 	return titleText;

}
// get form title in menu 
function getMenuTitle(formId,engTitle)
{
	//alert(formId+","+engTitle);
	
	/*localeName=document.getElementByID("localeNameStr").value;
	alert(localeName);*/
	//var formTitle=getFormTitle(formId)=="" || localeName=='english'?engTitle:getFormTitle(formId);
	var formTitle=getLocaleTitles(formId)=="" || localeName=='english'?engTitle:getLocaleTitles(formId);
	return formTitle;

}
// convert String to unicode
function stringToUnicode(str) {
  var unicodeString = '';
  for (var i=0; i < str.length; i++) {
    var theUnicode = str.charCodeAt(i).toString(16).toUpperCase();
    while (theUnicode.length < 4) {
      theUnicode = '0' + theUnicode;
    }
    theUnicode = '\\u' + theUnicode;
    unicodeString += theUnicode;
  }
//  var StringToUnicode=unicodeToString(unicodeString);
  return unicodeString;

}

// convert String to ascii
function stringToAscii(str)
{
	var asciiString="";
	if(str.length>0)
	for(i=0; i<str.length; i++)
	{
		var c = ""+str.charCodeAt(i);
		while(c.length < 3)
		{
		   c = "0"+c;
		}
		asciiString += c;
	}
	return(asciiString);
}

// convert unicode to String
function unicodeToString(uniString)
{
 if(uniString.indexOf("\\u")==-1)
 {
  return uniString;
 }
 else
 {
  //var a=stringToUnicode('dmnaH$Vm© H$moS>');
 // alert(a);
  var returnStr = "";
    var escapedSource = escape(uniString);
    var codeArray = escapedSource.split("%5Cu");
//    alert("escapedSource===="+codeArray.length);
    for(var i=1; i<codeArray.length; i++)
    {
      returnStr += String.fromCharCode("0x"+codeArray[i]);
    }
//    alert("returnStr=="+returnStr);
    return returnStr;
  }
  return "";
}


function setFontToCodeField(bean)
{
  var tableNo=0;
  while(bean[tableNo])
  {
    var fieldNo=0;
    var tableName=bean[tableNo];
    while(bean[tableNo+"*"+fieldNo])
    {
      var fieldName=bean[tableNo+"*"+fieldNo];
      var isCodeField=getPropertyValue(tableName,fieldName,"isa_code_field").toLowerCase();
      if(isCodeField=='y')
      {
          try
          {
             setFontToItem(fieldName,englishFontName,englishFontSize,englishFontWeight);
          }catch(e){}
      }
      fieldNo++;
    }
    tableNo++;
  }
  setHederFooter();
  return null;
}


function setFontGridCodeField(gridObject,frm)
{
 if(localeName!="english")
  {
          var rowNum=gridObject.getRowsNum();
          var r=0;
          if(frm!='e')
          {
            r=gridObject.getSelectedId();
            rowNum=gridObject.getSelectedId();
          }
          var tableName=gridObject.getHeaderCol(gridObject.getColumnCount()-2);
          var tableNo=getTableNo(tableName);
	  for(;r<=rowNum;r++)
	  {
		  for(var c=0;c<gridObject.getColumnCount()-2;c++)
		  {
		     var fieldName=bean[''+tableNo+'*'+c];
		     var isCodeField=getPropertyValue(tableName,fieldName,"isa_code_field").toLowerCase();
		     if(isCodeField=='y')
		       {
			gridObject.setCellTextStyle(r,c,"font-family:"+englishFontName+";font-size:"+englishFontSize)
		       }
		  }
	  }
  }
  return;
}

function setFontToItem(itemName,fontNameStr,fontSizeStr,fontWeightStr)
{

 try
 {
   document.getElementById(itemName).style.fontFamily=fontNameStr;
   document.getElementById(itemName).style.fontSize=fontSizeStr;
   document.getElementById(itemName).style.fontWeight=fontWeightStr;

  }catch(e){}
   return ;
}

function setLabelFromDict(itemName)
{
  try
  {
	  var fieldLabel=getDictLabels(itemName);
	// alert(fieldLabel+"==="+itemName+"==="+document.getElementById(itemName).type);
	  if(fieldLabel!="")
	  {
		  try
		  {
			   if(document.getElementById(itemName).type!="div")

			   {
					if(fieldLabel!="")
					{
						document.getElementById(itemName).innerHTML=fieldLabel;
					}
			   }
		  }
		  catch(e)
		  {
			 document.getElementById(itemName).value=fieldLabel;
			 //alert("inn");
		  
		  }
	  }
  }catch(e){}
  return ;
}

function setHederFooter()
{
   var headerFooterItemsStr="lbl_entryby,lbl_entrydate,lbl_authby,lbl_authdate,lbl_loguser,lbl_acdyr,lbl_user,but_find,";
   headerFooterItemsStr=headerFooterItemsStr+"lbl_entrystatus,login,exit,Delete_Row,Insert_Before,First,Previous,Next,Last,Show_Tree,Save,Reset,Return,add_row,add_new,lbl_mrk,lbl_snm,lbl_certgivn,lbl_preclsinfo,Search,fetch_data,rearrange_seq,msg,genarate,freeze,Run_Report_Pdf,Run_Report_Excel,loguser,add_new2,copy_value1,copy_value,but_find,Delete Entry,Copy,Cancel,lbl_user";
   headerFooterItemsStr=headerFooterItemsStr.split(",");
   for(var cnt=0;cnt<headerFooterItemsStr.length;cnt++)
   {
        try
        {
          setLabelFromDict(headerFooterItemsStr[cnt]);
         }catch(e){}
   }
   var itemStr="loguser,entryby,entrydate,authby,authdate,dummyentrystatus";
   itemStr=itemStr.split(",");
   for(var cnt=0;cnt<itemStr.length;cnt++)
   {
     try
     {
      setEngFontToItem(itemStr[cnt]);
     }catch(e){}
   }
   return;
}

function getLovColTitle(lovQueryId)
{
	var lovColTitleXml=getLocaleValues(localeName,'lovColTitleXml')
	var lovColTitle = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	lovColTitle =lovColTitle+"/config/"+lovColTitleXml;
	lovColTitleObj=loadXmlFile(lovColTitle); 
	var noOfTags=noOfTag(lovColTitleObj);
	var titleText="";
	var cnt=0;
	for(var titleCnt=0;titleCnt<noOfTags;titleCnt++)
	{
		var queryId=firstLevelNodeText(lovColTitleObj,titleCnt,"id");
		if(queryId==lovQueryId)
		{
		  titleText=firstLevelNodeText(lovColTitleObj,titleCnt,'null');
		  break;
		}
	}
	return titleText;
}

function addElementInList(itemId,textStr,valueStr)
{
 // if(window.ActiveXObject)
  {
    var opt = document.createElement('option');
    opt.text = textStr;
    opt.value = valueStr;
    itemId.add(opt); 
  }
/*  else
  {
    var entcnt.appendChild(itemId);
    entcnt.options[entcnt.options.length] = new Option(textStr,valueStr);
  }*/
  return '';
 
}

function removeElementFromList(itemId,len)
{
  //if(window.ActiveXObject)

  {
    for(var cnt=0;cnt<len;cnt++)
    {
	itemId.remove(0);
    }
  }
  return '';
}

function setSelectItemValue(itemId)
{
	try
	{
		if(localeName!="english")
		{
		 for(var i=0;i<itemId.length;i++)
			 {
			   var itemValue=getDictLabels(itemId.options[i].text);//itemId.options[i].value);
		
			   if(itemValue!="")
			   {
				itemId.options[i].text=itemValue;
				
			   }
			 }
		}
	}catch(e){}
}

// setPopulateValues function is used for populate value from 'populateQuery' query to item
function setPopulateValues(tableName,itemName)
{
	//alert(tableName+"  "+itemName);
    var selectQry=getPropertyValue(tableName,itemName,'populateQuery');
    newExecuteQuery(tableName,itemName,"jsplib/exeLoadData.jsp","n",'GEN','master',selectQry);
    var itemId = document.getElementById(itemName);
    var valueArray=getResultRowData.split("#");
    var len = itemId.length;
    removeElementFromList(itemId,len);
	var itemType="";
	try
	{
	  itemType=document.getElementById(itemName).type;
      itemType=itemType.toLowerCase();
	}catch(e){}
    addElementInList(itemId,'','');
    for(var cnt=1;cnt<valueArray.length-1;cnt++)
    {

		var valueStr=valueArray[cnt];
		var textStr=valueArray[cnt];
		if(valueArray[cnt].indexOf("~")!=-1)
		{
			var valueString=valueArray[cnt];
			valueString=valueString.split("~");
			valueStr=valueString[0];
			textStr=valueString[1];
		}
		addElementInList(itemId,textStr,valueStr);
    }
}

// getMultipleSelect function is used for after multi selected value set to maptofield
function getMultipleSelect(tableName,itemName,mapToField)
{
     var itemId=document.getElementById(itemName);
     var multipleSelectArray=new Array();
     var cnt=0;
     if(mapToField!="")
     {
	     for(var i=0;i<itemId.length;i++)
	     {
	       if(itemId.options[i].selected)
	       {
		    multipleSelectArray[cnt]=itemId.options[i].value;
		    cnt++;
	       }
	     }
		
	     document.getElementById(mapToField).value=multipleSelectArray;
     }
     return multipleSelectArray;
}

// setMultipleValues function is used for after execute query set multiple selection to this item
function setMultipleValues(itemName,itemMapTo)
{
   var valueArray=document.getElementById(itemMapTo).value;
   //alert(itemName+"==="+itemMapTo+"==="+valueArray);
   var itemId=document.getElementById(itemName);
   valueArray=","+valueArray+",";
   for(var i=0;i<itemId.length;i++)
	{
	  var itemValue=","+itemId.options[i].value+",";
	 // alert(itemName+"=="+itemMapTo+"=="+valueArray+"=="+itemValue+"=="+valueArray.indexOf(itemValue));
	  if(valueArray.indexOf(itemValue)!=-1)
	  {
		  //alert(valueArray+"==="+itemName+"==="+itemMapTo);
	     itemId.options[i].selected=true;
	  }
   }
}

// comboInit function is used for comboInit  init combo
function comboInit(tableName,divObjectName,itemName)
{
	var selectQry=getPropertyValue(tableName,itemName,'populateQuery');
	if(selectQry!="" && selectQry.toLowerCase().indexOf(' where ')==-1)
	{
		setPopulateInCombo(tableName,itemName);
	}
}

// setPopulateInCombo function is used for set value from 'populateQuery' query
function setPopulateInCombo(tableName,itemName)
{
	var divObject="";
	var tblTyp=getPropertyValue(tableName,"","type");
	var divObjectName=getPropertyValue(tableName,"itemName","divObject");
	if(tblTyp=="master")
	{
			var comboNo=getComboNo(itemName);
			comboObjectArray[comboNo] = new dhtmlXCombo(divObjectName, itemName,150);
			comboObjectArray[comboNo].attachEvent("onBlur", doOnComboBlur);
		//	combo.attachEvent("onChange", onChangeFunc);
		//	combo.attachEvent("onKeyPressed", onKeyPressedFunc);
		//	combo.attachEvent("onSelectionChange", onSelectionChangeFunc);
			divObject=comboObjectArray[comboNo];
	}
	else
	{
		divObject=getGridObject(tableName).getCombo(getFieldNo(tableName,itemName)); 
		divObject.clear();
	}
    var selectQry=getPropertyValue(tableName,itemName,'populateQuery');
    var tableType=getPropertyValue(tableName,"",'type').toLowerCase();
	newExecuteQuery(tableName,itemName,"jsplib/exeLoadData.jsp","n",'GEN','master',selectQry);
	
	var valueArray=getResultRowData.split("#");
	for(var cnt=1;cnt<valueArray.length;cnt++)
	{
		var valueStr=valueArray[cnt];
		var textStr=valueArray[cnt];
		if(valueArray[cnt].indexOf("~")!=-1)
		{
			var valueString=valueArray[cnt];
			valueString=valueString.split("~");
			valueStr=valueString[0];
			textStr=valueString[1];
		}
		if(tableType=="master")
		{
		  divObject.addOption(valueStr,textStr);
		}
		else
		{
		  divObject.put(valueStr,textStr);
		}
	}
}

// getComboNo function is user for get combo number of given field
function getComboNo(fieldName)
{
	var tableName=getTableName(fieldName);
	var tableNo=getTableNo(tableName);
	var fieldNo=0;//getFieldNo(tableName,fieldName);
	var comboNo=0;
	while(bean[''+tableNo+"*"+fieldNo])
	{
		var divObjectName=getPropertyValue(tableName,fieldName,"divObject");
		if(divObjectName!="")
		{
			comboNo++;
			//alert(divObjectName+"==="+bean[''+tableNo+"*"+fieldNo]+"==="+fieldName+"==="+comboNo);
		}
        if(bean[''+tableNo+"*"+fieldNo]==fieldName)
		{
			comboNo--;
			return comboNo;
		}
		fieldNo++;
	}
	return "";
}
// doOnComboBlur function is used for combo validate and add new option in combo
function doOnComboBlur()
{
	itemName=this.name;
	itemId=document.getElementById(itemName);
	itemId.value=this.getComboText();
	fieldObjectId=itemId;
	fieldObject=this.DOMelem_input;
	currentObject="";
	var tableName=getTableName(itemName);
        var fieldLabel=getPropertyValue(tableName,itemName,"prompt_id");
	fieldLabel=document.getElementById(fieldLabel).innerHTML;
	var addFlag=0;
	for(var cnt=0;cnt<this.optionsArr.length;cnt++)
	{
	   var valueStr=this.optionsArr[cnt].text;
	   if(valueStr==this.getComboText())
	   {
	     addFlag=1;
	     break;
	   }
	}
  	valid=validate(itemName,itemId.value);
//    window.status="doOnFieldBlur =="+fieldName +"==="+valid;
	if(!valid)
	{
		validFlag=1;
		validFieldFlag=1;
		this.DOMelem_input.focus();
		return false;
	}
	else
	{
		if (addFlag==0)
		{
		   this.addOption(this.getComboText(),this.getComboText());
		}
	//doOnFieldBlur(itemId);
        var primaryKey=getPropertyValue(tableName,"","primary_key_fields");
		if(primaryKey.indexOf(itemName)!=-1)
		{
			 this.DOMelem_input.readOnly=true;
		}
		try
		{
			var returnValue=myDoOnComboBlur(this);
		}catch(e){}
	}
	return true;
}


function setColumnWidth(tableName,columnName,columnWidth)
{
   gridObject=getGridObject(tableName);
   var colNo=getColumnNo(gridObject,columnName);
   gridObject.setColWidth(colNo,columnWidth);
   return null;
}

function setColumnType(tableName,columnName,columnType)
{
   var gridObject=getGridObject(tableName);
   var nocol = gridObject.getColumnCount();
   var tableName=gridObject.getHeaderCol(nocol-1);   
   colTypeStr=resetColType(gridObject);
   return null;
}

function setValueToField(tableName,fieldName,fieldValue)
{
	try
	{
	var tableType=getPropertyValue(tableName,'','type').toLowerCase();
	if(tableType=='detail')
	{
        gridObject=getGridObject(tableName);
		var  selRowId=gridObject.getSelectedId();
		var  selCellIndex=getColumnNo(gridObject,fieldName);
		gridObject.cells(selRowId,selCellIndex).setValue(fieldValue);
	}
	else
	{
		document.getElementById(fieldName).value=fieldValue;
	}
	}catch(e){}
	return null;
}

function getValueFromField(tableName,fieldName)
{
	var fieldValue="";
	try
	{
	var tableType=getPropertyValue(tableName,'','type').toLowerCase();
	if(tableType=='detail')
	{
        gridObject=getGridObject(tableName);
		var  selRowId=gridObject.getSelectedId();
		if(!selRowId)
		{
		   selRowId=gridObject.getRowsNum()-1;
		}
		var  selCellIndex=getColumnNo(gridObject,fieldName);
		fieldValue=gridObject.cells(selRowId,selCellIndex).getValue();
	}
	else
	{
		fieldValue=document.getElementById(fieldName).value;
	}
	}catch(e){}
	return fieldValue;
}

function setColumnHeader(tableName,columnName,columnHeader)
{

   gridObject=getGridObject(tableName);
   var colNo=getColumnNo(gridObject,columnName);
   gridObject.setHeaderCol(colNo,columnHeader);
   	return null;
}

function setColumnJustify(tableName,columnName,columnAlign)
{
   var gridObj=getGridObject(tableName);
   var tableNo=getTableNo(tableName);
   var fieldNo=0;
   var colAlignStr="";
   var fi="";
   var fs="";
   while(bean[""+tableNo+"*"+fieldNo])
   {
		var fieldName=bean[""+tableNo+"*"+fieldNo].toLowerCase();
		if(fieldName==columnName)
		{
			fi=fieldNo;
			fs=columnAlign;
		}
		var colAlign=getPropertyValue(tableName,fieldName,'justify');
		colAlign=colAlign.toLowerCase();
		if(colAlign.indexOf('l')!=-1)
		  {
		  colAlign="left";
		  }
		if(colAlign.indexOf('r')!=-1)
		  {
			  colAlign="right";
		  }
		if(colAlign.indexOf('c')!=-1)
		  {
		  colAlign="center";
		  }					
		colAlignStr=colAlignStr+colAlign+",";
		fieldNo++;
   }
   colAlignStr=colAlignStr.substr(0,colAlignStr.length-1);
   gridObj.setColAlign(colAlignStr);	
   	return null;
}


function setLabel(tableName,columnName,labelText)
{
	//alert(columnName+"===="+labelText)
	try
	{
	var labelId=getPropertyValue(tableName,columnName,'prompt_id');
	document.getElementById(labelId).innerHTML=labelText;
	}
	catch(e){}
	return null;
 }
 
 function toTitleCase(itemString)
 {
	 var wordStr=itemString.split(" ");
	 var titleCaseString="";
	 for(var wordCnt=0;wordCnt<wordStr.length;wordCnt++)
	 {
		 var wordValue=wordStr[wordCnt];
		 if(wordValue!="")
		 {
			 var len =wordValue.length;
//			 alert(wordValue+"===="+len+"==="+wordValue.substring(1,len));
			 wordValue=wordValue.substring(0,1).toUpperCase()+wordValue.substring(1,len).toLowerCase();
			 titleCaseString=titleCaseString+wordValue+" ";
		 }
	 }
	 if(titleCaseString=="")
	 {
		 titleCaseString=itemString;
	 }
	 titleCaseString=trim(titleCaseString);
	 return titleCaseString;
 }
 
 
 function deleteEntry()
 {
     var tableNo=0;
	 var locRepl=true;
	 var masterDelete=0;
	 var deleteRowCnt=0;
	 var deleteQueryArray = new Array();
     if (showAlert("32^","","",2))
	 {
		 
		try
		 {
			   extraOnDeleteEntry();
		
		 }
		 catch(e)
		 {
		 }									
		 while(bean[tableNo])
		 { 
			var tableName=bean[tableNo];
			var fieldName=bean[tableNo+'*'+0];
			var tableType=getPropertyValue(tableName,'','type');
			var databaseBlock=getPropertyValue(tableName,'','database_block').toLowerCase();
			var deleteAllow=getPropertyValue(tableName,'','deleteAllow').toLowerCase();
			if(databaseBlock=='y' && deleteAllow=='y')
	 		{
				if(tableType=='detail')
				{
						gridObject=getGridObject(tableName);
						for(var rowCount=0;rowCount<gridObject.getRowsNum();rowCount++)
						{
							gridObject.selectRow(rowCount,true);
							var deleteValidateQuery=getPropertyValue(tableName,"",'deleteValidateQuery');
							if(deleteValidateQuery!="")
							{
								if(validateRecord(tableName,deleteValidateQuery))
								{
										var deleteFrom=deleteFromGrid();
										deleteQueryArray[deleteRowCnt]=mapValues(deleteFrom);
										deleteRowCnt++;
								}
								else
								{
									locRepl=false;
									break;
								}
							}
						}
				}
				else
				{
					// alert("tableType=="+tableType);
					var deleteValidateQuery=getPropertyValue(tableName,"",'deleteValidateQuery');
					//alert("deleteValidateQuery="+deleteValidateQuery);
					if(deleteValidateQuery!="")
					{
						//alert(1);
						//alert("--"+validateRecord(tableName,deleteValidateQuery));
						//alert("tableName=="+tableName);
						var validateRecordFlag=validateRecord(tableName,deleteValidateQuery);
						//alert("d=="+validateRecordFlag);
						if(validateRecordFlag)
						{
							var deleteQuery='delete from '+tableName ;
							whereCondition=getWhereCondition(tableName);
							deleteQuery=deleteQuery+whereCondition;
							deleteQueryArray[deleteRowCnt]=mapValues(deleteQuery);
							deleteRowCnt++;
							//alert(deleteQuery);
						}
						else
						{
							locRepl=false;
							break;
						}
					}
				}
			}
			if(locRepl==false)
			{
				break;
			}
			tableNo++;
		 }
		
	 if(locRepl)
	 {
		 try
		 {
			 var st = beforeDeleteEntry();
			 //alert("st "+st);
			 if(st)
			 {
				 deleteRowCnt=deleteQueryArray.length;
				 deleteRowCnt--;
				 for(;deleteRowCnt>=0;deleteRowCnt--)
				 {
					 var deleteQuery=deleteQueryArray[deleteRowCnt];
					 newExecuteQuery(bean[0],bean[0+"*"+0],"jsplib/exeLoadData.jsp","n",moduleName,'master',deleteQuery);
				 }
				 try
				 {
					 afterDeleteEntry();
				 }
				 catch(e){}
				 location.replace(documentUrl);
			 }
		 }
		 catch(e){}
	 }
	 else if(!locRepl)
	 {
		 showAlert("30^","","",1);
	 }
   }
 }
 
 
 function deleteFromGrid()
 {
	var selrowid=gridObject.getSelectedId();
	var colNo = gridObject.getColumnCount()-1;
	var rowId =gridObject.getSelectedId();
	var rowIndex =gridObject.getRowIndex(rowId);
	var curVal=gridObject.cells(rowId,colNo).getValue();
    var tableName=gridObject.getHeaderCol(colNo);
	var tableNo=getTableNo(tableName);
	var fieldName=bean[tableNo+'*'+0];
	var deleteQuery="";
	if(curVal==0)
	{
		gridObject.editor=null;
		gridObject.deleteSelectedItem();
		deleteQuery="";
	}
	else
	{
       deleteQuery='delete from '+tableName ;
	   whereCondition=getWhereCondition(tableName);
	   deleteQuery=deleteQuery+whereCondition;
	}
	return deleteQuery;
 }
 
 function validateRecord(tableName,queryString)
 {
    var tableNo=getTableNo(tableName);
	var fieldName=bean[tableNo+"*"+0];
	newExecuteQuery(tableName,fieldName,"jsplib/exeLoadData.jsp","n",'GEN','master',queryString);
	if (getResultData=="") 
	{
		return true;
	}
	var valueArray=getResultRowData.split("#");
	for(var cnt=1;cnt<valueArray.length;cnt++)
	{
		var valueStr=valueArray[cnt];
		if(valueArray[cnt]!=0)
		{
			return false;
		}
	}		
	return true;
}

function getWhereCondition(tableName)
{
	var primaryKeyFields=getPropertyValue(tableName,"",'primary_key_fields').toLowerCase();
	//alert(primaryKeyFields);

	var whereCondition="";
	primaryKeyFields=primaryKeyFields.split(",");
	for(var cnt=0;cnt<primaryKeyFields.length;cnt++)
	{
		if(cnt==0)
		{
			whereCondition=" where "+primaryKeyFields[cnt]+"=%"+getFieldName(tableName,primaryKeyFields[cnt]);
		}
		else
		{
			whereCondition=whereCondition+" and "+primaryKeyFields[cnt]+"=%"+getFieldName(tableName,primaryKeyFields[cnt]);
		}
	}
	return whereCondition;
}

function getEditAllow(tableName,fieldName)
{
	var editAllowTableValue="y";
	var editAllowFieldValue="y";
	if(exeQryFlag!=0)
	{
		var tableCnt = getTableNo(tableName);
		var editAllowTableQuery=getPropertyValue(tableName,'','editAllowQuery');
		var editAllowFieldQuery=getPropertyValue(tableName,fieldName,'editAllowQuery');
		if(!isBlank(editAllowFieldQuery))
		{
			newExecuteQuery(tableName,tableName,"jsplib/exeLoadData.jsp","n",moduleName,'master',editAllowFieldQuery);
			editAllowFieldValue=getResultData.toLowerCase();
			return editAllowFieldValue;
		}
		if(!isBlank(editAllowTableQuery))
		{
			newExecuteQuery(tableName,tableName,"jsplib/exeLoadData.jsp","n",moduleName,'master',editAllowTableQuery);
			editAllowTableValue=getResultData.toLowerCase();
			return editAllowTableValue;
		}
	}
    return "y";
}
//Start editAllowField
function editAllowField(tableName,fieldName,editAllowValue)
{
	var tableType=getPropertyValue(tableName,'','type');
	var tableNo=getTableNo(tableName);
	var disableField=false;
	if(editAllowValue=="n")
	{
		disableField=true;
	}
	else

	{
		disableField=false;
	}
	if(tableType=='detail')
	{
		//try
		{
			var gridObjetct=getGridObject(tableName);
			var rowId=gridObjetct.getSelectedId();
			var columnNo=getColumnNo(gridObjetct,fieldName);
			//alert(gridObjetct.cells(rowId,columnNo).getDisabled());
			var colType=gridObjetct.getColType(columnNo);
			//if(!gridObjetct.cells(rowId,columnNo).getDisabled())
			if(colType!="ro")
			{
				document.getElementById("allowFieldFocus").value=tableName+"~"+fieldName+"~"+disableField+"~"+editAllowValue;
				validFieldFlag=0;
				validFlag=0;
				document.getElementById("allowFieldFocus").focus();
			}
		}
		//catch(e){}
	}
	else if(tableType=='master')
	{
		document.getElementById("allowFieldFocus").value=tableName+"~"+fieldName+"~"+disableField+"~"+editAllowValue;
		try
		{
			var itemType=document.getElementById(fieldName).type;
			if(itemType.indexOf("select")!=-1 && !(document.getElementById(fieldName).disabled))
			{
				validFieldFlag=0;
				validFlag=0;
				document.getElementById("allowFieldFocus").focus();

			}
			else if(itemType=="textarea" && !(document.getElementById(fieldName).readonly))
			{
				validFieldFlag=0;
				validFlag=0;
				document.getElementById("allowFieldFocus").focus();

			}
			else if(!(document.getElementById(fieldName).readOnly))
			{
				validFieldFlag=0;
				validFlag=0;
				document.getElementById("allowFieldFocus").focus();
			}
			
		}
		catch(e){window.status=e;}
	}
	//window.status=tableName+"==="+tableType+"==="+fieldName+"==="+validFlag+"==="+validFieldFlag;
	return true;
}
//End editAllowField

function navigateReadOnlyItem()
{
	try
	{
		var valueStr=document.getElementById("allowFieldFocus").value;
		if(valueStr.indexOf("~")!=1)
		{
			valueStr=valueStr.split("~");
			var tableType=getPropertyValue(valueStr[0],"","type");
			if(tableType=="master")
			{
				if(valueStr[2]=="true")
				{
					var itemType=document.getElementById(valueStr[1]).type;
					var fieldName=valueStr[1];
					if(itemType.indexOf("select")!=-1 && !(document.getElementById(fieldName).disabled))
					{
						document.getElementById(fieldName).readonly="readonly";
					}
					else if(itemType=="textarea" && !(document.getElementById(fieldName).readonly))
					{
						document.getElementById(fieldName).readonly="readonly";
					}
					else if(!(document.getElementById(fieldName).readOnly))
					{
						document.getElementById(fieldName).readOnly=true;
					}
				}
				validFieldFlag=0;
				validFlag=1;
				try
				{
					document.getElementById(fieldName).focus();
				}catch(e){}
			}
			else if(tableType=="detail")
			{
					var gridObjetct=getGridObject(valueStr[0]);
					var rowId=gridObjetct.getSelectedId();
					var columnNo=getColumnNo(gridObjetct,valueStr[1]);
					if(valueStr[2]=="true")
					{
						setPropertyValue(valueStr[0],valueStr[1],"column_type","ro");
						//gridObjetct.cells(rowId,columnNo).setDisabled(true);
					}
					validFieldFlag=0;
					validFlag=1;
					gridObj.selectCell(gridObj.getRowIndex(rowId),columnNo,false,false,true);
			}
		}
	}catch(e)
	{
	}
	return true;
}
function modifyEntry()
{
   var tableNo=0;
   var validateModify=true;
   var validateModifyFlag=0;
   while(bean[tableNo])
  { 
	var tableName=bean[tableNo];
	var fieldName=bean[tableNo+'*'+0];
	var tableType=getPropertyValue(tableName,'','type');
	var databaseBlock=getPropertyValue(tableName,'','database_block').toLowerCase();
	var modifyValidateQuery=getPropertyValue(tableName,'','modifyValidateQuery').toLowerCase();
	if(databaseBlock=='y' && !isBlank(modifyValidateQuery))
	{
		if(tableType=='detail')
		{
				gridObject=getGridObject(tableName);
				for(var rowCount=0;rowCount<gridObject.getRowsNum();rowCount++)
				{
					   var colNo = gridObject.getColumnCount()-1;
			           var lastCellVal=gridObject.cells(gridObject.getRowId(rowCount),colNo).getValue();
			 		   if(lastCellVal.indexOf('~U~')!=-1)
					   {
						gridObject.selectRow(rowCount,true);
						
						var selrowid=gridObject.getSelectedId();
						//   alert(rowCount+"==="+selrowid);
						//var rowIndex =gridObject.getRowIndex(rowCount);
						var fieldNo=0;
						var modifyValidateQuery=getPropertyValue(tableName,"",'modifyValidateQuery');
						if(modifyValidateQuery!="")
						 {
							while(bean[tableNo+"*"+fieldNo])
							{
								modifyValidateQuery=getPropertyValue(tableName,"",'modifyValidateQuery');
								var displayWidth=getPropertyValue(tableName,bean[tableNo+"*"+fieldNo],"display_width");
								var saveRequired=getPropertyValue(tableName,bean[tableNo+"*"+fieldNo],"save_required").toLowerCase();
								if(modifyValidateQuery!="" && saveRequired=='y') // Number(displayWidth)>0)
								{
									if(!validateRecord(tableName,modifyValidateQuery))
									{
									   var fieldName=bean[tableNo+'*'+fieldNo];
									   var databaseValue=trim(getDatabaseValue(tableName,fieldName,Number(rowCount)+1));
									   var actualValue=trim(getValueFromField(tableName,fieldName));
									   if(databaseValue!=actualValue && databaseValue!="")
									   {
										  validateModify=false;
										  validateModifyFlag=1;
										  break;
									   }
									}
								}
								fieldNo++;
							}
						}
					}

			       if(validateModifyFlag==1)
				   {
						break;
				   }
			  }
		}
		else
		{
			var modifyValidateQuery=getPropertyValue(tableName,"",'modifyValidateQuery');
			if(modifyValidateQuery!="")
			{
				if(!validateRecord(tableName,modifyValidateQuery))
				{

						var fieldNo=0;
						while(bean[tableNo+"*"+fieldNo])
						{
						   var fieldName=bean[tableNo+'*'+fieldNo];
						   var databaseValue=trim(getDatabaseValue(tableName,fieldName,''));
						   var actualValue=trim(getValueFromField(tableName,fieldName));
						   if(databaseValue!=actualValue && databaseValue!="")
						   {
							  validateModify=false;
							  validateModifyFlag=1;
							  break;
						   }
						   fieldNo++;
					   }
				 }
			}
		}
	}
    if(validateModifyFlag==1)
	{
		break;
	}
	tableNo++;
 }
 if(!validateModify)
 {
	 showAlert("30^","","",1)
 }
 return validateModify;
}

// return value true if current item value is not equal to database value otherwise return false
function isNotEqualDbValue(fieldName,rowNumber)
{   	//alert("in isnotEqual");
	   var tableName=getTableName(fieldName);
	   var databaseValue=getDatabaseValue(tableName,fieldName,rowNumber);
	   var actualValue=getValueFromField(tableName,fieldName);
	 //alert(databaseValue+" ====   "+actualValue);
	   
	   if(databaseValue!=actualValue)
	   {
		  return true;
	   }
	   return false;
	
}
function hierarchyUpdate(tableName,code,codeFieldName,hierarchyNoFieldName,rowNumberFieldName,levelFieldName,parentCodeFieldName,noOfChildsFieldName,oldParentCode,newParentCode)
{
	var selectQuery="select count(1) cnt from "+tableName+" where "+codeFieldName+"='"+code+"'";
	newExecuteQuery(tableName,parentCodeFieldName,"jsplib/exeLoadData.jsp","n",moduleName,'master',selectQuery);
	var cnt=getResultData;
	if (cnt!=0 && databaseValue==actualValue)
	{
//		alert(" not change");
	   return true;
	}

	if(cnt!=0)
	{
		var baseurlStr=document.URL;
		baseurlStr = baseurlStr.substring(0,baseurlStr.indexOf(projectName)+projectNameLength)+"//";
		var url=baseurlStr+"jsplib//hierarchyUpdate.jsp?tableName="+tableName+"&code='"+code+"'&codeFieldName="+codeFieldName+"&hierarchyNoFieldName="+hierarchyNoFieldName
		url=url+"&rowNumberFieldName="+rowNumberFieldName+"&levelFieldName="+levelFieldName+"&noOfChildsFieldName="+noOfChildsFieldName+"&parentCodeFieldName="+parentCodeFieldName;
		url=url+"&oldParentCode='"+oldParentCode+"'&newParentCode='"+newParentCode+"'";
		var req="";
		if (window.XMLHttpRequest)
		{
			req = new XMLHttpRequest();
			req.onreadystatechange = updateReqChange;
			req.open("GET", url, false);
			req.send(null);
		}
		// branch for IE/Windows ActiveX version
		else if (window.ActiveXObject)
		{
			req = new ActiveXObject("Microsoft.XMLHTTP");
			if (req)
			{
				req.onreadystatechange = updateReqChange;
				req.open("GET", url, false);
				req.send(null);
			}

		}
   }
}

function updateReqChange()
{
	// only if req shows "complete"
	//window.status= "start of function updateReqChange with status ="+req.readyState;
	if (req.readyState == 4)
	{
		// only if "OK"
		if (req.status == 200)
		{
			var res = req.responseText;
			//alert(" processReqChange"+res);
			if(res.indexOf("Exception")==-1)
			{
				return res;
			}

			else
			{
				return 'sucess';
			}
		}
	}
    //window.status= "end of function processReqChange ";
    window.clearTimeout(mytimeout);
    return true;
}

function doOnBeforeSave()
{
//getHierarchyValues('hier_test','CC','hie_code','hie_no','hie_rownumber','hie_level','hie_pcode','hie_noofchilds','BB','A');
//hierarchyUpdate('hier_test','CC','hie_code','hie_no','hie_rownumber','hie_level','hie_pcode','hie_noofchilds','BB','A');
  try
	{
		var beforeSave=doOnMyBeforeSave();
	}
	catch(e){}
	return true;
}

function doOnAfterSave()
{
	try
	{
		authReqd();
	}catch(e){}
	var afterSave=true;
	try
	{
		afterSave=doOnMyAfterSave();
	}
	catch(e){}
	return afterSave;
	// window.status="end function save_fun ";
}

function getHierarchyValues(tableName,code,codeFieldName,hierarchyNoFieldName,rowNumberFieldName,levelFieldName,parentCodeFieldName,noOfChildsFieldName,oldParentCode,newParentCode)
{
	var actualValue=newParentCode;
	var databaseValue=oldParentCode;
	var codeLevel=1;
		selectQuery="select count(1) cnt from "+tableName+" where "+codeFieldName+"='"+code+"'";
		newExecuteQuery(tableName,parentCodeFieldName,"jsplib/exeLoadData.jsp","n",moduleName,'master',selectQuery);
		var cnt=getResultData;
  	    if (cnt!=0 && databaseValue==actualValue)
		{
//		alert(" not change");
		   return true;
		}
		if( (actualValue=="" && databaseValue!="") || (cnt==0))
		{
			var selectQuery="select nvl(max("+rowNumberFieldName+"),0)+1 maxNo from "+ tableName;
			newExecuteQuery(tableName,parentCodeFieldName,"jsplib/exeLoadData.jsp","n",moduleName,'master',selectQuery);
			var rowno=getResultData;
			setValueToField(rowNumberFieldName,rowno);
			setValueToField(levelFieldName,1);
			hierNo=getResultData+",";
			setValueToField(hierarchyNoFieldName,hierNo);
			selectQuery="select count(1) cnt from "+tableName+" where nvl("+parentCodeFieldName+",'*')='"+code+"'";
			newExecuteQuery(tableName,parentCodeFieldName,"jsplib/exeLoadData.jsp","n",moduleName,'master',selectQuery);
			setValueToField(noOfChildsFieldName,getResultData);
//		alert("if === rownumber ="+rowno+"=="+" level=1 hierNo="+hierNo+" noOfchilds ="+getResultData);
		}
		else
		{
			var hieCnt=0;
			var selectQuery="select "+rowNumberFieldName+","+levelFieldName+"+1 "+levelFieldName;
			selectQuery=selectQuery+", "+hierarchyNoFieldName+" from "+tableName+" where "+codeFieldName+"='"+actualValue+"'";
			newExecuteQuery(tableName,parentCodeFieldName,"jsplib/exeLoadData.jsp","n",moduleName,'master',selectQuery);
			var valueArray=getResultData.split("~");
			setValueToField(rowNumberFieldName,valueArray[0]);
			setValueToField(levelFieldName,valueArray[1]);
			hierNo=valueArray[2];
			selectQuery="select count(1) cnt from "+tableName+" where "+parentCodeFieldName+"='"+actualValue+"'";
			newExecuteQuery(tableName,parentCodeFieldName,"jsplib/exeLoadData.jsp","n",moduleName,'master',selectQuery);
			hieCnt=Number(getResultData)+1;
			hierNo=hierNo+hieCnt+",";
		    setValueToField(hierarchyNoFieldName,hierNo);
			selectQuery="select count(1) cnt from "+tableName+" where nvl("+parentCodeFieldName+",'*')='"+code+"'";
			newExecuteQuery(tableName,parentCodeFieldName,"jsplib/exeLoadData.jsp","n",moduleName,'master',selectQuery);

			setValueToField(noOfChildsFieldName,getResultData);
//		alert("else == rownumber ="+valueArray[0]+" level= "+valueArray[1]+" hierNo="+hierNo +" noofchilds=="+getResultData);
		}
	return true;
}

function setConnSession(session)
{
	
	var baseurl=document.URL;
	var p=baseurl.indexOf(projectName+"/");
	p=baseurl.indexOf("/",p+1);
	baseurl=baseurl.substring(0,p+1);
	baseurl=baseurl+"jsplib/setConnSession.jsp?conn="+session;
	callAjax(baseurl);
	//location.replace(baseurl);
	//alert("session"+session);
}

function callAjax(url)
{	
	//alert ("Retriving Data");
	if (window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = sessionprocess;	
		req.open("GET", url, false);
		req.send(null);
	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange =  sessionprocess;		
			req.open("GET", url, false);
			req.send(null);
		}
	}
}
function sessionprocess()
{
  // only if req shows "complete"
	
  if(req.readyState == 4)
	{
		//alert("req.readyState="+req.readyState+"    "+"req.status="+req.status);
		if(req.status == 200)
		{
			window.setTimeout(function()
									   { 
									   for(var resCnt=0;resCnt<=1000;resCnt++);
									   //window.status="in executeQuery function";
									   },10);			
			reportStatus='C';
//	newExecuteQuery("","","jsplib/exeLoadData.jsp","n","GEN","master","select SCH_VARVALUE  from  CONFIGURATIONS_PRM_GEN where SCH_VARCODE='REPORT_PATH'");
		//	var pathval=getResultData;
			var res = req.responseText;
			getResultData=res;
			//alert(getResultData);
			if(res.indexOf(".pdf")!=-1 || res.indexOf(".xls")!=-1)
			{
			   var fileName= trim(res)+"#";
			   fileName=fileName.split("#");
			   var baseurl=document.URL;
			 //  var 
			   var path=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
				if(fileName[1].indexOf(".pdf")!=-1)
				{
					path=path+"//REPORT//TempHtml//"+fileName[1];
					window.open(path);				}
				else
				{
					var projectIni = new Array();
					projectIni=setIniIdValue();
					//var excelPath=getIniIdValue("excelPath")+fileName[1];//../../REPORT/TempExcel/";
					var pathval="../../REPORT/TempExcel/"+fileName[1];
					var view=window.open("","view","fullscreen=0");
					view.document.write("<html><head></head><body>");
					view.document.write("<a href='"+pathval+"'><font size='+5' color='red'>Download File</font> <BR>   "+fileName[1]+"</a>");
					view.document.write("</body></html>");
					view.window.resizeTo(400,300);
				}
			}
		}
		else
		{
			alert("Problem In Retrieving Data.Please Check The Server Connection...");
		}
	}
}

function code_getResrpt(url)
{
    if (window.XMLHttpRequest)
    {
        req = new XMLHttpRequest();
		req.onreadystatechange = code_saverpt;
		req.open("GET",url, false);
		req.send(null);
    }
    // branch for IE/Windows ActiveX version
    else if (window.ActiveXObject)
    {
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange = code_saverpt;
			req.open("GET", url, false);
			req.send(null);
		}
    }  
}
function code_saverpt()
{
//	alert("result...."+req.readyState+"---"+req.status);
	if (req.readyState == 4)
	 {
		if (req.status == 200)
		 {
		     //alert(11);
			 var res = req.responseText;
//res = res.split('#');
			//alert("result...."+res);
		}
		
	}
}

function createFormBean(xmlFile)
{
        //window.status = "start of function createFormBean ...........";
		var fl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
		if(localeName!="english")
		{
			var combineFile=fl+"/config/"+"combine.txt";
			loadXmlContent(combineFile);
		    localeFontName=getLocaleValues(localeName,'fontFamily');
		}
		var alertsXml="alerts.xml";
 		alertsXml=fl+"/config/"+alertsXml.replace(".xml","_text.txt");
		if(localeName=="english")
		{
			loadXmlContent(alertsXml);
	    }
		var textFile=xmlFile.replace(".xml","_text.txt");
		
		loadXmlContent(textFile);
		//alert(textFile);
		displayBean();
		if(localeName!="english")
        {
			var setFont=setFontToCodeField(bean);
        }
		return bean;
}

function loadXmlContent(fileName)
{
        if (window.XMLHttpRequest)
        {// code for IE7+, Firefox, Chrome, Opera, Safari
            this.xmlhttp = new XMLHttpRequest();
        }

        else
        {// code for IE6, IE5
            try
            {
                this.xmlhttp = new ActiveXObject("Msxml2.XMLHTTP");
            } catch (e1)
            {
                try
                {// older version of Msxml
                    this.xmlhttp = new ActiveXObject("Microsoft.XMLHTTP");
                } catch (e2)
                {
                    this.xmlhttp = null;
                }
            }
        }
        xmlhttp.onreadystatechange = function()
        {
            if (xmlhttp.readyState == 4 && xmlhttp.status == 200)
            {// Display response when success.
                var fileContent = xmlhttp.responseText;
				//alert(" fileName :"+fileName+" fileContent : "+fileContent);
				getTextOfXmlFile(fileName,fileContent);
				
            }
        }
        this.xmlhttp.open("GET", fileName, false);
        this.xmlhttp.send();
}

function getTextOfXmlFile(fileName,fileContent)
{
	var lastindexno=fileName.lastIndexOf('/')+1;
	var fileName_1= (fileName.toLowerCase()).substring(lastindexno);
	var formName="";
	try
	{
		formName=(formObject.name).toLowerCase();
	}catch(e){}
	var formNameText=formName+"_text.txt";
	var selectFile=formName+"_select.txt";
	var insertFile=formName+"_insert.txt";
	var updateFile=formName+"_update.txt";
	var deleteFile=formName+"_delete.txt";
	//alert(fileName_1+"===="+formName+"==="+formNameText);
   //alert(fileName_1.indexOf(formNameText));
	
//	alert(fileName+"==="+insertFile+"==="+updateFile+"==="+deleteFile);
//alert(" fileName : "+fileName+" fileContent : "+fileContent+" saveFile : "+saveFile);
/*	if(document.getElementById("hid_saveall_str").value==fileName)
	{
		document.getElementById("recordStatus").value = fileContent;
//		alert(document.getElementById("hid_saveall_str").value);
	}*/
	if(fileName_1==("combine.txt"))
	{
			fileContent = fileContent.split("###");
		//	alert("locale.xml=="+fileContent[0]);

		//	alert("marathiFormTitle.xml=="+fileContent[1]);
		//  alert("marathiAlerts.xml=="+fileContent[2]);
		//	alert("marathi.xml=="+fileContent[3]);
			
			if(fileContent[0].indexOf("$locales$")!=-1) // locale.xml
			{
				var tagArray=fileContent[0].split("$locales$");
				tagArray=tagArray[1].split("$locale$");
				tagArray=tagArray[1].split("`");
				var localeTagName=tagArray[0];
				var cnt=0;
				for(var i=1;cnt<tagArray.length-1;i++)
				{
					var tagNameValue=tagArray[i].split("$");
				  localeArray[cnt]=localeTagName+"`"+tagNameValue[1]+"`"+tagNameValue[2];
				  cnt++;
				}
			}
			if(fileContent[1].indexOf("$formTitles$")!=-1)
			{
				var tagArray=fileContent[1].split("$formTitles$");
				tagArray=tagArray[1].split(formObject.name);
				var tagnamevalue=tagArray[1].split("`");
				localeTitleArray[0]=formObject.name+"`"+tagnamevalue[1];
				//alert(localeTitleArray[0]);
			}
			if(fileContent[2].indexOf("$alerts$")!=-1)
			{
				//alert(1);
				var tagArray=fileContent[2].split("$alerts$");
				tagArray=tagArray[1].split("$alert$");
				//alert(fileName+"==="+tagArray);
				var cnt=0;
				for(var i=1;i<tagArray.length;i++)
				{
					var id=tagArray[i].split("`");
					alt_bean[id[0]]=id[1];
					//break;
				}
			}
			if(fileContent[3].indexOf("$labels$")!=-1)
			{
				var cnt=0;
				dictLabelArray[cnt]=fileContent[3];
			}	

	}
	else if(fileName_1==formNameText)
		{
				//alert(createAllArray);
				createAllArray(fileContent);
		}
	else if(fileName_1==selectFile)
		{
				selectArray=fileContent.split("###");
		}
	else if(fileName_1==insertFile)
		{
				insertArray=fileContent.split("###");
		}
	else if(fileName_1==updateFile)
		{
				updateArray=fileContent.split("###");
		}
	else if(fileName_1==deleteFile)
		{
				deleteArray=fileContent.split("###");
		}
	else if(fileName_1=="alerts_text.txt")
		{
			var tagArray=fileContent.split("$alerts$");
			tagArray=tagArray[1].split("$alert$");
			//alert(fileName+"==="+tagArray);
			var cnt=0;
			for(var i=1;i<tagArray.length;i++)
			{
				var id=tagArray[i].split("`");
				alt_bean[id[0]]=id[1];
				//break;
			}
		}			
	else
	{
		textFileContent=fileContent;
	}
}

function createAllArray(fileContent)
{
//alert(1);
		if(moduleName!="")
		{
		
			var setTitleReturn=setFormTitle(formTitile);
			if(setTitleReturn==0)
			{
				return ;
			}
		}
		var txtObject= fileContent.split("$sequence$");///[ ^A-Za-z0-9.-:/$ ]/g);
		var jsObject= txtObject[0].split("$table$");///[ ^A-Za-z0-9.-:/$ ]/g);
		var atime=(new Date()).getTime();
		var formProperty=jsObject[0].split("$form$");
		formProperty=formProperty[1].split("@");
		var formTitile="";
		for(var i=0;i<formProperty.length-1;i++)// Start Create Of Form Porperty Bean	
		{
			 var nameValueArray=trim(formProperty[i]);
			 nameValueArray=nameValueArray.split("$");
			 formPropertyArray[''+i]=nameValueArray[1];
			 //alert(nameValueArray[1]+"==="+nameValueArray[2]);
			 if(nameValueArray[1].toLowerCase()=="title")
			 {
				 formTitile=nameValueArray[2];
			 }
			 formPropertyValueArray[''+i]=nameValueArray[2];
			 //alert(formPropertyArray[''+i]+"==="+formPropertyValueArray[''+i]);
		}// End Create Of Form Porperty Bean	
		//alert(moduleName);
		var sequenceCnt=0;
		var len=txtObject.length;
		for(var sequencePropertyCnt=1;sequencePropertyCnt<len;sequencePropertyCnt++) // Start Create Sequence Bean
		{
			//alert(txtObject[sequencePropertyCnt]);
			var sequenceProperty=txtObject[sequencePropertyCnt].split("@");
			var sequencePropertyValue_1=sequenceProperty[0].split("$");
			var sequencePropertyValue_2=sequenceProperty[1].split("$");
			seq_bean[sequenceCnt]=sequencePropertyValue_1[0];
			//alert("sequence name "+sequencePropertyValue_1[0]);
			// select query of sequence
			if(sequencePropertyValue_1[1]=="selqry")
			{
				seq_bean[sequenceCnt+"*"+sequenceCnt] =sequencePropertyValue_1[2];
				//alert(" select query of sequence "+sequencePropertyValue_1[2]);
			}
			// update statement of sequence
			if(sequencePropertyValue_2[1]=="updtqry")

			{
				seq_bean[sequenceCnt+"*"+sequenceCnt+"*"+sequenceCnt] =sequencePropertyValue_2[2];
				//alert(" update query of sequence "+sequencePropertyValue_2[2]);
			}
			sequenceCnt++;
		}// End Create Sequence Bean
//  Start Create Bean of table , field, and Field Property
        var labelCnt=0;
		var gridNo=0;
		var grdNo=0;
		//alert(jsObject.length);
		for(var tableCnt=0;tableCnt<jsObject.length-1;tableCnt++)//  Table bean start
		{

			var propertyArray=jsObject[tableCnt+1].split("$fields$");

			var tableProperty=propertyArray[0].split("@");
		 	var tableType="";
			var columnNameStr="";
			var columnHeaderStr="";
			var intWidth="";
			var intType="";
			var intAlign="";
			var intCombo ="";
			var intAlignVal="";
			var intHdrAlignVal=new Array();
			var intSorting="";
			var dataTypeStr=',varchar,char,varchar2,date,';
			var dataTypeInt=',int,number,real,float,';
			var tableName="";
			var sortAllow="n";
			var attachFilter="";
			var attachSearch="";
			var attachFilterStr="";
			var attachSearchStr="";
			var enablePaging="n";
			for(var tablePropertyCnt=0;tablePropertyCnt<tableProperty.length-1;tablePropertyCnt++)//  Table property bean start
			 {
				 //alert(tableProperty[tablePropertyCnt]);
				var nameValueArray=trim(tableProperty[tablePropertyCnt]);
				 nameValueArray=nameValueArray.split("$");
				 if(tablePropertyCnt==0)
				 {
					bean[''+tableCnt]=nameValueArray[0];
					xmlBean[''+tableCnt] = bean[''+tableCnt];
					tableName=nameValueArray[0];
					//alert("tablename="+bean[''+tableCnt]+"==="+tableCnt);
				 }
				 tablePropertyArray[''+tableCnt+"*"+tablePropertyCnt]=nameValueArray[1];
				 tablePropertyValueArray[''+tableCnt+"*"+tablePropertyCnt]=nameValueArray[2];
				 if(nameValueArray[1].toLowerCase()=="type")
				 {
					 tableType=nameValueArray[2];
					 if(tableType.toLowerCase()=="detail")
					 {
						gridNo=grdNo;
					 	grid_bean[gridNo]=tableName;
		 				gridObjectArray[gridNo] = new dhtmlXGridObject(tableName);
						gridObjectArray[gridNo].setImagePath("../../jslib/dhtmlxSuite_v412_pro/codebase/imgs/");
						grdNo++;
					 }
				 }
				 if(nameValueArray[1].toLowerCase()=="sortallow")
				 {
					 sortAllow=nameValueArray[2].toLowerCase();
				 }
				 if(nameValueArray[1].toLowerCase()=="attachfilter")
				 {
					 attachFilter=nameValueArray[2].toLowerCase();
				 }
				 if(nameValueArray[1].toLowerCase()=="attachsearch")
				 {
					 attachSearch=nameValueArray[2].toLowerCase();
				 }
				 if(nameValueArray[1].toLowerCase()=="sortallow")
				 {
					 sortAllow=nameValueArray[2].toLowerCase();
				 }
				 if(nameValueArray[1].toLowerCase()=="enablepaging")
				 {
					 enablePaging=nameValueArray[2].toLowerCase();
				 }
				 //alert(tableCnt+"= table property name == "+nameValueArray[0]+"==="+nameValueArray[1]+" and value =="+nameValueArray[2]);
			 }//  Table property bean end
			//alert(propertyArray[1]);
			var fieldArray=propertyArray[1].split("$field$");
			var selectQry="";
			var divObjectName="";
			var toolTip="";
			for(var fieldCnt=0;fieldCnt<fieldArray.length-1;fieldCnt++) // field bean start
			{
				 var requiredStr="";
				 var lovreqdStr="";
				 var localePromptId="";
				 var fieldProperty=fieldArray[fieldCnt+1].split("@");
				 var fieldName="";
				 var propertyStr="";
				 var beanvalue="";
				 var visiblePropertyValue="";
				 var displayWidthValue="";
				 var visiblePropertyValue="";
				 var selectQry="";
				 var coType="";
				 var divObjectName="";
				 var hintValue="";
				 var tabOrder="";
				 var regionalOrEnglish="r";
				 var dataType="";
				 var isa_code_field="";
				 toolTip=toolTip+"true,";
				 for(var fieldPropertyCnt=0;fieldPropertyCnt<fieldProperty.length-1;fieldPropertyCnt++) // field property bean start
				 {
					var nameValueArray=trim(fieldProperty[fieldPropertyCnt]);
					 nameValueArray=nameValueArray.split("$");
					 if(fieldPropertyCnt==0)
					 {
//  Field bean
						fieldName=nameValueArray[0];
						//alert(fieldName);
						bean[''+tableCnt+"*"+fieldCnt]=nameValueArray[0];
						xmlBean[''+tableCnt+"*"+fieldCnt] = bean[''+tableCnt+"*"+fieldCnt];
					 }
					 //tablePropertyArray[''+tableCnt+"*"+fieldCnt]=nameValueArray[1];

					 propertyStr=''+tableCnt+"*"+fieldCnt+"*"+fieldPropertyCnt;
					 var propertyName=nameValueArray[1];
					 var propertyValue=nameValueArray[2];
					 //alert(propertyName);
					 //alert(propertyValue);
					 allFieldPropertyArray[propertyStr]=nameValueArray[1]
//  Field Property bean
					 bean[propertyStr]=nameValueArray[2];
					 xmlBean[propertyStr] = bean[propertyStr];
					 
// * add in label for required Property					
					 if(propertyName=='required')
					 {
						 if(nameValueArray[2].toLowerCase()=="y")
						 {
							requiredStr="*";
						 }
					 }
					 if(propertyName=="regionalOrEnglish")
					 {
						 regionalOrEnglish=propertyValue.toLowerCase();
					 }
					if(propertyName=="datatype")				 
					{
						 dataType=propertyValue.toLowerCase();
					}
					if(propertyName=="isa_code_field")					 
					{
						 isa_code_field=propertyValue.toLowerCase();
					}
					 if(propertyName=='copy_value_from')
					 {
						 try
						 {
							 document.getElementById(fieldName).value=document.getElementById(propertyValue).value;
						 }catch(e){}
					 }
// [F9] add in label for lovreqd Property					 
					 if(propertyName=='lovreqd')
					 {
						 if(nameValueArray[2].toLowerCase()=="y")
						 {
							lovreqdStr='['+helpKeyOne+']';
						 }
					 }
// label Array create
					 if(propertyName=='prompt_id')
					 {
						lbl_bean[''+labelCnt]=propertyValue;
					 }
					 if(propertyName=='prompt')
					 {
						lbl_bean[''+labelCnt+"*"+labelCnt]=propertyValue;
					 }
					 if(propertyName=='localePromptId' && localeName!="english")
					 {
						 if(propertyValue!='`')
						 {
							localePromptId=nameValueArray[2];
							var localePrompt=getDictLabels(localePromptId);
							if(localePrompt!="")
							{
								lbl_bean[''+labelCnt+"*"+labelCnt]=getDictLabels(localePromptId);
							}
						 }				 
					 }
					  if(propertyName=="mapToField")
					  {
						mapToFieldString=mapToFieldString+fieldName+"~"+bean[propertyStr]+",";
					  }
					  if(propertyName=="fieldquery")
						 {
							 if(propertyValue!='`')
							 {
								queryFieldName=queryFieldName+fieldName+",";
							 }
						 }
					if(propertyName=="populateQuery")
					 {
						 if(propertyValue!='`')
						 {
							selectQry=propertyValue;
						 }
					 }
					if(propertyName=="divObject")
					 {
						 if(propertyValue!='`')
						 {
							divObjectName=propertyValue;

						 }
					 }
// set hint to current field
					/* if(propertyName=='hint' && tableType=='master')
					 {
						var hintValue=nameValueArray[2];
					   try
					   {
						  if(hintValue!="`")
						  {
						  	document.getElementById(fieldName).title=hintValue;
						  }
					   }
					   catch(e){}
					 }*/
                    if(tableType.toLowerCase()=="detail") // start table type detail
					{
						 if(propertyName=='datatype')
						 {
							 dataType=propertyValue.toLowerCase();
							if(dataTypeStr.indexOf(dataType)!=-1)
							{
								intSorting=intSorting+"str,";
							}
							else if(dataTypeInt.indexOf(dataType)!=-1)
							{
								intSorting=intSorting+"int,"
							}
							else
							{
								intSorting=intSorting+"str,";
							}
						 }
						 if(propertyName=='sortAllow')
						 {
							 sortAllow=propertyValue;
							 intSorting=intSorting+","+sortAllow;
						 }
						 if(propertyName=='visible')
						 {
							 visiblePropertyValue=propertyValue;
						 }
						 if(propertyName=='display_width')
						 {
							 displayWidthValue=propertyValue;
							if(visiblePropertyValue.toLowerCase()=='n')
							{
								displayWidthValue=0;
							}
							intWidth=intWidth+displayWidthValue+",";
						 }
						 if(propertyName=='enabled')
						 {
								if(propertyValue.toLowerCase()=='n')
								{
									columnTypeValue='ro';
								}
						 }
						 if(propertyName=='column_type')
						 {
							coType=propertyValue;
							intType=intType+coType+",";
						 }
						 if(propertyName=='combo_value_prompts')
						 {
							intCombo=propertyValue;
						 }
						 if(propertyName=='justify')
						 {
							intAlignVal=propertyValue.toLowerCase();
							if(intAlignVal.indexOf('l')!=-1)
							  {
							  intAlignVal="left";
							  }
							if(intAlignVal.indexOf('r')!=-1)
							  {
								  intAlignVal="right";
							  }
							if(intAlignVal.indexOf('c')!=-1)
							  {
							  intAlignVal="center";
							  }					
							  intAlign=intAlign+intAlignVal+",";
							  intHdrAlignVal[fieldCnt]="text-align:"+intAlignVal+";";
						 }
						 if(!isBlank(attachFilter) && attachFilter=='y')
						 {
							 if(attachFilterStr=="")
							 {
								attachFilterStr="#text_filter";
							 }
							 else
							 {
								attachFilterStr=attachFilterStr+",#text_filter";
							 }
						 }
						 if(!isBlank(attachSearch) && attachSearch=='y')
						 {
							 if(attachSearchStr=="")
							 {
								attachSearchStr="#text_search";
							 }
							 else
							 {
								attachSearchStr=attachSearchStr+",#text_search";
							 }
						 }
					} // end table type detail
					 //alert(" field property name == "+nameValueArray[1]+" and value =="+nameValueArray[2]);
				 }// field property bean end
				 //alert(lbl_bean[''+labelCnt]);
			   tableType=tableType.toLowerCase();
			   beanValue=lbl_bean[''+labelCnt+"*"+labelCnt]+requiredStr+lovreqdStr;
			   if(localeName!="english")
			   {
				   if(regionalOrEnglish=="e" || (dataTypeInt+",date").indexOf(dataType)!=-1 || isa_code_field=="y" )
					{
						englishFields=englishFields+fieldName+",";
					}
					else
					{
						regionalFields=regionalFields+fieldName+",";
					}
			   }
			  if(tableType=="master")
			   {
				   
				   try{
				   var fieldNmObject=document.getElementById(fieldName);
				   var itemType=fieldNmObject.type;
				   			    
				   try
				   {
				   	  document.getElementById(lbl_bean[''+labelCnt]).innerHTML=beanValue;
				   }catch(e){}

					if(",text,select-one,select-multiple,password,textarea,".indexOf(itemType)!=-1)
				   {
					   lastFieldName=fieldName;
				   }
				  if(selectQry!="" && selectQry.toLowerCase().indexOf(' where ')==-1 && (itemType=='select-multiple' || itemType=='select-one'))
				  {
					setPopulateValues(tableName,fieldName);
				  }
				  if(fieldNmObject.type=="select-one" || fieldNmObject.type=="select-multiple")
				  {
						setSelectItemValue(fieldNmObject);
				  }
				  if(divObjectName!="")
				  {
					 comboInit(tableName,divObjectName,fieldName);
				  }	
				   }catch(e){}
			   }
			  else if(tableType=="detail")
				{
					if(coType.indexOf('ro')==-1)
					 {
						   tabOrder=tabOrder+fieldCnt+",";
					 }
					if(coType.indexOf('co')!=-1)
					{
					  //value1~prompt1#value2~prompt2#
					  if(intCombo!=null && selectQry =="")
					  {
						var combobox=gridObjectArray[gridNo].getCombo(fieldCnt); 
						comboValueList=intCombo.split("#");

						for(var i=0;i<comboValueList.length;i++)
						{
						  var comboVal=comboValueList[i].split("~");
						  var itemValue="";
						  if (localeName!="english")
						  {
							  itemValue=getDictLabels(comboVal[1]);//comboVal[0]);
							  if(itemValue!="")
							  {
								  comboVal[1]=itemValue;
							  }
						  }
						  combobox.put(comboVal[0],comboVal[1]);
						}
					  }
					  else if (selectQry!="" && selectQry.toLowerCase().indexOf(' where ')==-1)
					  {
						setPopulateInCombo(tableName,fieldName);
					  }
					}			
				   if(columnHeaderStr=="")
					{
					  columnNameStr=fieldName;
					  columnHeaderStr=beanValue;
					}
				   else
					{
					  columnNameStr=columnNameStr+","+fieldName;
					  columnHeaderStr=columnHeaderStr+","+beanValue;
					}
			    }
				
			   labelCnt++;
		    } // field  bean end
			//alert(tableName+"=="+tableType);
			if(tableType=="detail")
			{
				grid_bean[gridNo+"*"+gridNo]=columnHeaderStr; // assign column header
				grid_bean[gridNo+"*"+gridNo+"*"+gridNo]=columnNameStr; // assign column names
				intWidth=intWidth.substring(0,intWidth.length-1);
				intType=intType.substring(0,intType.length-1);
				intAlign=intAlign.substring(0,intAlign.length-1);
				tabOrder=tabOrder.substring(0,tabOrder.length-1);
				/*if(isBlank(sortAllow) || sortAllow=='y')
				{
				   intSorting=intSorting.substring(0,intSorting.length-1);
				   
				   //gridObjectArray[gridNo].enableStableSorting(true);
				  // alert(intSorting);
				   gridObjectArray[gridNo].setColSorting(intSorting);
				}*/

				toolTip=toolTip.substring(0,toolTip.length-1);
				//alert(toolTip);
				//gridObjectArray[gridNo].attachToObject(document.getElementById(grid_bean[gridNo]));
			//alert(tableName+"==="+grid_bean[gridNo+"*"+gridNo]+"==="+intWidth+"==="+intType+"==="+intAlign+"==="+intSorting+"=="+intHdrAlignVal);
				gridObjectArray[gridNo].setHeader(grid_bean[gridNo+"*"+gridNo],null,intHdrAlignVal);

				gridObjectArray[gridNo].setInitWidths(intWidth);
				gridObjectArray[gridNo].setColTypes(intType);
				gridObjectArray[gridNo].setColAlign(intAlign);
				
				if(isBlank(sortAllow) || sortAllow=='y')
				{
				   intSorting=intSorting.substring(0,intSorting.length-1);
				   /*gridObjectArray[gridNo].enableStableSorting(true);
				   var intSortingArray=intSorting.split(",");
				   for(var sortNo=0;sortNo<intSortingArray.length;sortNo++)
				   {
				   	gridObjectArray[gridNo].sortRows(sortNo,intSortingArray[sortNo],"asc");
				  // alert(intSorting);
				   }*/
				   gridObjectArray[gridNo].setColSorting(intSorting);
				}
			    gridObjectArray[gridNo].attachEvent("onEditCell",doOnCellEdit);
				gridObjectArray[gridNo].attachEvent("doOnEnter",doOnEnter);
				gridObjectArray[gridNo].attachEvent("onCheckbox",doOnCheck);
				gridObjectArray[gridNo].attachEvent("onSelectStateChanged",onSelectStateChanged);
				gridObjectArray[gridNo].attachEvent("onRowSelect",doOnRowSelected);
				gridObjectArray[gridNo].attachEvent("onRowDblClicked",doOnRowDbClick);  
				gridObjectArray[gridNo].setSkin("dhx_skyblue");
				if(!isBlank(attachFilterStr))
				{
					gridObjectArray[gridNo].attachHeader(attachFilterStr);
				}
				if(!isBlank(attachSearchStr))
				{
					gridObjectArray[gridNo].attachHeader(attachSearchStr);
				}
				//alert(gridNo);
				gridObjectArray[gridNo].init();
				gridObj=gridObjectArray[gridNo];	
				//alert(gridObj);
				try
				{
					gridObj.enableSmartRendering(true,10);
					if(enablePaging=="y")
					{
						var tablePaging=tableName+"_PagingArea";
						gridObj.enablePaging(true, 10, 4, tablePaging);
						gridObj.setPagingSkin("toolbar", "dhx_skyblue");
						gridObj.enableDistributedParsing(true);
						gridObj.enablePreRendering(50); 
					}
				}catch(e){}
				//click -> enable/disable editing by single click,dblclick ->enable/disable editing by double click,f2Key->enable/disable editing by pressing F2 key
				gridObj.enableEditEvents(true,true,true);
				gridObj.enableTooltips(toolTip);
//				gridObj.setTabOrder(tabOrder);
//				gridObj.enableEditTabOnly(true);
			}						
		}// table bean end
        var tbCnt=0;
		while(bean[tbCnt])
		{
			tbCnt++;
		}
//		alert(tbCnt+"==="+grid_bean.length);
		if(tbCnt==1 && grid_bean.length==1)
		{
			var tableName=bean[0];
			var database_block=getPropertyValue(tableName,"","database_block").toLowerCase();
			//alert(database_block);
			if(database_block=="y")
			{
				tableExecuteQuery();
			}
		}
//  End Create Bean of table , field, and Field Property
		//displayBean();
	   var btime=(new Date()).getTime();
	 //  alert(atime+"==="+btime);
	   return bean;
}

function doOnCheck(rowId, cellInd, state)
{
	var status=true;
	try
	{
	   var lastCellVal=gridObject.cells(rowId,gridObject.getColumnCount()-1).getValue();
		if(lastCellVal!=0)
		{
			 var lastCellValueStr=rowId+"~U~";
			 if(lastCellVal.indexOf(lastCellValueStr)!=-1)
			 {
				gridObject.cells(rowId,gridObject.getColumnCount()-1).setValue(lastCellValueStr);
			 }

		}
		status=extraDoOnCheck(rowId, cellInd, state);
	}catch(e){}
	return true;
}
function displayBean()
{
	var tbNo=0;
	while(bean[""+tbNo])
	{
	  var fieldNo=0;
	  while(bean[""+tbNo+"*"+fieldNo])
	  {
		var propNo=0;
		while(bean[""+tbNo+"*"+fieldNo+"*"+propNo])
		{
		  //alert(" table name ="+bean[""+tbNo]+"=field Name ="+bean[""+tbNo+"*"+fieldNo]+" property Name ="+allFieldPropertyArray[""+tbNo+"*"+fieldNo+"*"+propNo]+"= property Value ="+bean[""+tbNo+"*"+fieldNo+"*"+propNo]);
		  propNo++;
		}
		fieldNo++;
		break;
	  }
	  tbNo++;
	  //break;
	}
}


function getLabel(labelId)
{
   var labelCnt=0;
   while(lbl_bean[labelCnt])
   {
	   if(lbl_bean[labelCnt]==labelId)
	   {
		   break;
	   }
	   labelCnt++;
   }

   return lbl_bean[labelCnt+"*"+labelCnt];
}

function goToLogin_fun()
{
	var new_url = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
    new_url = new_url+"/jsplib/login.jsp";

   	location.replace(new_url);
}
function process_popGrid(jspName,xmlName,projName,tableName,valueStr)
{
	//	alert("In populateGrid");
	var baseurl=document.URL;
	var p = baseurl.lastIndexOf("/");   
	baseurl = baseurl.substr(0,p+1); 
	var url=baseurl+jspName+"?valueStr="+valueStr+"&xmlNm="+xmlName+"&projNm="+projName+"&tableName="+tableName;
   // process_generate(url,tableName,xmlName);
  // alert(url);
   process_generate(url);
}
function process_generate(url)
{
//alert("In generate of js");	
       if (window.XMLHttpRequest)
       {
          req = new XMLHttpRequest();
		  req.onreadystatechange = process_succ_gene;
          req.open("GET", url, true);
	      req.send(null);
       }
       // branch for IE/Windows ActiveX version
       else if (window.ActiveXObject)
       {
		 req = new ActiveXObject("Microsoft.XMLHTTP");
		 if (req)
		 {
		    req.onreadystatechange = process_succ_gene;		
	        req.open("GET", url, true);
	        req.send(null);
		 }
      }
}

function process_succ_gene()
{
	  if (req.readyState == 4)
	  {
           //alert("Here 2  "+ req.status);
		  if (req.status == 200)
		  {
		     var res = req.responseText;
			  //alert("1.. succ_gene " + res);
		     success = process_mess_xml(res);
			 //alert("2..=====Success = " + success);			 
		     if(success!= 'Y')
			 {
                  //alert("====Problem In Retrieving Data.Please Check The Server Connection...");

			 }
			 else
			 {
				 //alert(rtime);
				 timedRefresh(rtime);  
			 }
		  }
	      else
	      {
		     alert("**********Problem In Retrieving Data.Please Check The Server Connection...");
          }
	  }
}

function setTextvalues()
{
   var bsurl=documentUrl;
   var projectName=bsurl.split("/");
   projectName=projectName[3];
   var projectNameLength=projectName.length;
   bsurl=bsurl.substring(0,bsurl.indexOf(projectName)+projectNameLength)+"/";
   var par_str="entryby=LIST&entrydate=1/1/2013&recordStatus=null&hid_saveWith=null&hid_all_str=";

   var url=bsurl +"jsplib/commonSaveData.jsp?"+par_str;
   //alert("url in setTextvalues : "+url);
   dummy_insertajx(url);
}

function dummy_insertajx(url)
{
//alert("In generate of js");	
       if (window.XMLHttpRequest)
       {
          req = new XMLHttpRequest();
		  req.onreadystatechange = dummy_insertajx_gene;
          req.open("GET", url, true);
	      req.send(null);
       }
       // branch for IE/Windows ActiveX version
       else if (window.ActiveXObject)
       {
		 req = new ActiveXObject("Microsoft.XMLHTTP");
		 if (req)
		 {
		    req.onreadystatechange = dummy_insertajx_gene;		
	        req.open("GET", url, true);
	        req.send(null);
		 }
      }
}
function dummy_insertajx_gene()
{
	  if (req.readyState == 4)
	  {
          
		  if (req.status == 200)
		  {
		  }
	      else
	      {
		    // alert("**********Problem In Retrieving Data.Please Check The Server Connection...");
          }
	  }
}

function treeGridAjax(queryId,valueStr,tableName)
{
	//ValueStr Concat With ~ ,Queryid from treegrid.xml
	//window.status="start function treeGridAjax";
	progress();
	var treeGridObject=getGridObject(tableName);
	var path = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"/";
	// valueStr = 1~1 
	var bsurl=path.substring(0,baseurl.indexOf(projectName)+projectNameLength);

	var sessionid="";
	try
	{
		sessionid = document.getElementById("sessionid").value; 
	}catch(e){}
	
	var jspName="jsplib/treeGridDataXml.jsp";
        url=path+jspName+"?sessionid="+sessionid+"&bsurl="+bsurl+"&queryId=";
		url=url+queryId+"&valueStr="+valueStr;
//		alert(url);
	if	(window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = treeGridAjaxPRC;
		req.open("GET", url, false);
		req.send(null);
	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange = treeGridAjaxPRC;
			req.open("GET", url, false);
			req.send(null);
		}
	}
	
	if(getResultData.indexOf("tree_")!=-1)
	{
		execute_qry_flg=1;
		exeQryFlag=1;
		gridObject=treeGridObject;
		treeGridObject.enableTreeCellEdit(false);
		treeGridObject.enableSmartRendering(true); 
//		treeGridObject.enableTreeGridLines();
//		alert(getResultData);
		treeGridObject.startFastOperations();
		treeGridObject.clearAndLoad(getResultData,function(){afterTreeGridLoad(treeGridObject);},'xml');
		treeGridObject.stopFastOperations();
//		alert("processing complete");
	}
	//window.status="end function treeGridAjax";
}

function afterTreeGridLoad(gridObject)
{
	gridObject.expandAll();
	try
	{
		var tableName=gridObject.getHeaderCol(gridObject.getColumnCount()-1);
		afterExecuteQuery(tableName);
	}
	catch(e){}
}
function treeGridAjaxPRC()
{
	//window.status="start function treeGridAjaxPRC";
	// only if req shows "complete"
	if (req.readyState == 4)
	{
		// only if "OK"
		if (req.status == 200)
		{
			var res = req.responseText;
			res=res.split("#");
			var xmlName=res[1];
				//alert(xmlName);
			var path = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"/";
			if(xmlName!="")
			{
				xmlName=path+"config/tempxml/"+xmlName;
				getResultData=xmlName;
			}
		}
	}
	//window.status="end function treeGridAjaxPRC";
}
function treeSave(tableName)
{
	var treeGridObject=getGridObject(tableName);
	var id=1;
	try
	{
		while(true)
		{
			treeGridObject.selectRow(treeGridObject.getRowIndex(id),true);
			treeGridObject.openItem(id);			
			id++;
		}
	}
	catch(e){}
}

function exportData(currentObject)
{
	//alert(currentObject);
	if(currentObject.id=="Run_Report_Pdf")
	{
		gridObject.toPDF('http://dhtmlxgrid.appspot.com/export/pdf', 'color');
		//gridObject.toPDF("../../gridV3_5/dhtmlxGrid/codebase/grid-excel-php/generate.php");
	}
	else if(currentObject.id=="Run_Report_Excel")
	{
		//gridObject.toExcel('http://dhtmlxgrid.appspot.com/export/excel', 'color');
		//alert("!");
		//gridObject.toExcel("../../gridV3_5/dhtmlxGrid/codebase/grid-excel-php/generate.php");
		
		//gridObject.toExcel('http://dhtmlxgrid.appspot.com/export/excel', 'color');
	
	}
}

function loadDataForm()
{
	var paraStr;
	paraStr= location.search.substring(1);
	if(paraStr!="")
	{
		var paraList=paraStr.split("&");
		var pkFieldStr=getPropertyValue(bean[0],"","primary_key_fields");
		pkFieldStr=pkFieldStr.split(",");

		for(var pcnt=0;pcnt<pkFieldStr.length;pcnt++)
		{
			
			var queryStr=paraList[pcnt].split("=");
			var itemName=pkFieldStr[pcnt];
			var itemValue=queryStr[1];
			document.getElementById(itemName).value=itemValue;
			try
			{
				document.getElementById(itemName).disabled=true;
			}catch(e){}
		}
		var firstField=bean["0"+"*"+"0"];
		tableExecuteQuery();
	}
}

function saveAndResume()
{
	var befSaveRes=true;
	try
	{
		befSaveRes=beforeSaveResume();
	}
	catch(e)
	{
		befSaveRes=true;
	}
	if(befSaveRes)
	{
		var st = commonSaveFun('R');
		try
		{
			afterSaveAndResume(st);
		}
		catch(e)
		{
			
		}
	}
}

function saveData(tableObject,rowNoStr)
{
	if(rowNoStr!="X")
	{
		var insUpdDelStr="";
		var tableName=tableObject.getHeaderCol(tableObject.getColumnCount()-1);
		var tableNo=getTableNo(tableName);
		var insertStrArray=insertArray[tableNo];
		var updateStrArray=updateArray[tableNo];
		var deleteStrArray=deleteArray[tableNo];
		rowNoStr=rowNoStr+"";
/*		if(rowNoStr.indexOf(",")==-1)
		{
			rowNoStr=rowNoStr+",";
		}*/
		var rowNoStrArray=rowNoStr.split(",");
		for(var rowno=0;rowno<rowNoStrArray.length;rowno++)
		{
			var fieldCount=0;
			var  rowId=rowNoStrArray[rowno];
			var lastVal=tableObject.cells(rowId,tableObject.getColumnCount()-1).getValue();
			if(lastVal=="0")
			{
				insUpdDelStr=insertStrArray;
			}
			else if(lastVal.indexOf("-1")!=-1)
			{
				insUpdDelStr=deleteStrArray;
			}
			else if(lastVal.indexOf("~U~")!=-1)
			{
				insUpdDelStr=updateStrArray;
			}
			while(bean[tableNo+"*"+fieldCount])
			{
				var fieldName=bean[tableNo+"*"+fieldCount];
				var fieldValue="";
				var saveReq=getPropertyValue(tableName,fieldName,"save_required").toLowerCase();
				var pkFields=getPropertyValue(tableName,"","primary_key_fields");
				if(saveReq=="y")
				{
					var fieldDataType=getPropertyValue(tableName,fieldName,"datatype").toLowerCase();
					fieldValue=tableObject.cells(rowId,getColumnNo(tableObject,fieldName)).getValue();
					var columnType=getPropertyValue(tableName,fieldName,"column_type").toLowerCase();
					if(columnType=="ch")
					{
						if(fieldValue=="0")
						{
							fieldValue="N";
						}
						else
						{
							fieldValue="Y";

						}
					}
					fieldValue=create_valid_str(fieldDataType,fieldValue);
					fieldName="%"+fieldName+" ";
					fieldValue=fieldValue+" ";
					while(insUpdDelStr.indexOf(fieldName)!=-1)
					{
						insUpdDelStr=insUpdDelStr.replace(fieldName,fieldValue);
					}
				}//if end save required
			   fieldCount++;
			 }//while end of field count
			 if(insUpdDelStr!="")
			 {
				newExecuteQuery(tableName,"","jsplib/exeLoadData.jsp","n",moduleName,'master',insUpdDelStr);
			 }
		}//end of number record for loop
	}
	alert("Record Saved");
	location.replace(document.URL);
}

function dummyInsDel()
{
	try
	{
		var dummydelete="delete from USERS_MST_GEN where USM_CODE is null";
		newExecuteQuery("dummy","dummy","jsplib//exeLoadData.jsp",'n','MAN',"master",dummydelete);
	}catch(e){}
	try
	{
		var dummyinsert="insert into USERS_MST_GEN(USM_INITIALS)values('Avinash')";
		newExecuteQuery("dummy","dummy","jsplib//exeLoadData.jsp",'n','MAN',"master",dummyinsert);
	}catch(e){}
	try
	{
		var dummydelete="delete from USERS_MST_GEN where USM_CODE is null";
		newExecuteQuery("dummy","dummy","jsplib//exeLoadData.jsp",'n','MAN',"master",dummydelete);
	}catch(e){}
}

function setWait()
{
	progressBar=window.setTimeout(function()
						   { 
						   for(var resCnt=0;resCnt<=1000;resCnt++);
						   //window.status="in executeQuery function";
						   },3000);
}

function progress() 
{
	try
	{
		document.getElementById("progressBarDiv").style.display="";
		progressBar=window.setTimeout(function()
							   { 
							   for(var resCnt=0;resCnt<=500;resCnt++);clearProgress();
							   },500);
	}catch(e){}
}

function clearProgress()
{
	try
	{
		document.getElementById("progressBarDiv").style.display="none";
	}catch(e){}
}
/*
		***		New Function By Anand as on 2 July 2014		***
		setPopulateInCombo() function requirs to get data from table but if we want to populate combobox based on the data which is not seve yet 
		or a sttatic values then we can/t add it using above method. So this new function adds this functionality.
*/
function setPopulateInCombo_Static(tableName,itemName,str)
{
	var divObject="";
	var tblTyp=getPropertyValue(tableName,"","type");
	var divObjectName=getPropertyValue(tableName,"itemName","divObject");
	if(tblTyp=="master")
	{
			var comboNo=getComboNo(itemName);
			comboObjectArray[comboNo] = new dhtmlXCombo(divObjectName, itemName,150);
			comboObjectArray[comboNo].attachEvent("onBlur", doOnComboBlur);
		//	combo.attachEvent("onChange", onChangeFunc);
		//	combo.attachEvent("onKeyPressed", onKeyPressedFunc);
		//	combo.attachEvent("onSelectionChange", onSelectionChangeFunc);
			divObject=comboObjectArray[comboNo];
	}
	else
	{
		divObject=getGridObject(tableName).getCombo(getFieldNo(tableName,itemName)); 
	}
	
	var tableType=getPropertyValue(tableName,"",'type').toLowerCase();
	var valueArray=str.split("#");
	
	for(var cnt=1;cnt<valueArray.length;cnt++)
	{

		var valueStr=valueArray[cnt];
		var textStr=valueArray[cnt];
		if(valueArray[cnt].indexOf("~")!=-1)
		{
			var valueString=valueArray[cnt];
			valueString=valueString.split("~");
			valueStr=valueString[0];
			textStr=valueString[1];
		}
		if(tableType=="master")
		{
		  divObject.addOption(valueStr,textStr);
		}
		else
		{
		  	divObject.put(valueStr,textStr);
		}
	}
}

function auditUserAuthority()
{
	var user	=	document.getElementById("usrtype").value;
	var progPara=	document.URL;
	progPara	=	progPara.split("par=");
	progPara	=	progPara[1];
	var myTitle	=	document.getElementById("frm_name").value;
	var new_url = 	baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	new_url 	= 	new_url+"/menu/man_menu.jsp";
	
	if(user=='D')
	{
		if(progPara=='E' || progPara=='V' || progPara=='D'|| myTitle=='Audit Data Retrieval')
		 {
			 showAlert("You Do Not Have Authority Of This Program.","","",1);
			 location.replace(new_url);
		 }
	}
	else if(user=='A')
	{
		if(progPara=='C' || progPara=='D'|| myTitle=='Audit Data Retrieval')
		 {
			 showAlert("You Do Not Have Authority Of This Program.","","",1);
			 location.replace(new_url);
		 }
	}
	else if(user=='i' || user=='I')
	{
		if(progPara=='E' || progPara=='V' || myTitle=='Audit Data Retrieval')
		{
			 showAlert("You Do Not Have Authority Of This Program.","","",1);
			 location.replace(new_url);
		 }
	}
}

// in select query column sequence - prgh_code- program code ,prgh_desc-  program description ,prgh_progfilename - jsp name
function showInMenu(selectQuery,module)
{
		if(isBlank(module))
		{
			module="MAN";
		}
		newExecuteQuery('test','test',"jsplib/exeLoadData.jsp","n",module,'master',selectQuery);
		var prgList=getResultRowData.split("#");
		for(var prgCnt=1;prgCnt<prgList.length-1;prgCnt++)
		{
			var prgNmList=prgList[prgCnt].split("~");
			stm_aix("p3i0","p1i0",[0,getMenuTitle(prgNmList[0],prgNmList[1]),"","",-1,-1,0,"../"+module+"/jspservlet/"+prgNmList[2]]);
		}
}

function doGetCaretPosition (ctrl) {
	var CaretPos = 0;	// IE Support
	if (document.selection) {
	//ctrl.focus ();
		var Sel = document.selection.createRange ();
		Sel.moveStart ('character', -ctrl.value.length);
		CaretPos = Sel.text.length;
	}
	// Firefox support
	else if (ctrl.selectionStart || ctrl.selectionStart == '0')
		CaretPos = ctrl.selectionStart;
	return (CaretPos);
}

function setCaretPosition(ctrl, pos){
	if(ctrl.setSelectionRange)
	{
		ctrl.focus();
		ctrl.setSelectionRange(pos,pos);
	}
	else if (ctrl.createTextRange) {
		var range = ctrl.createTextRange();
		range.collapse(true);
		range.moveEnd('character', pos);
		range.moveStart('character', pos);
		range.select();
	}
}

function createMenu(mainmenuQry,submenuQry,progQry)
{
	newExecuteQuery('test','test',"jsplib/exeLoadData.jsp","n","MAN",'master',mainmenuQry);
	var mainmenuList=getResultRowData.split("#");
	for(var mainmenuCnt=1;mainmenuCnt<mainmenuList.length-1;mainmenuCnt++)
	{
		var mainmenu=mainmenuList[mainmenuCnt].split("~");
		mainmenu=mainmenu[0];
		stm_ai("p0i0",[0,mainmenu,"","",-1,-1,0," ","_self","","","","",0,0,0,"","",7,7,0,0,1,"#FFFFFF",1,"#FFFFFF",1,""," ",3,3,0,0,"#000000","#000000","#000000","#ffffff","Normal 10pt Verdana","Normal 10pt Verdana",0,0],0,0);
		stm_bpx("p0","p0",[1,4,0,0,0,3,0,0]);
		if(!isBlank(submenuQry))
		{
			var submenuQry_1=submenuQry;
			submenuQry_1=submenuQry_1.replace("%dha_mainmenu","'"+mainmenu+"'");
			var submenuQryCnt="select count(dha_submenu) cnt from("+submenuQry_1+")";
			newExecuteQuery('test','test',"jsplib/exeLoadData.jsp","n","MAN",'master',submenuQryCnt);
			if(Number(getResultData)!=0)
			{
				newExecuteQuery('test','test',"jsplib/exeLoadData.jsp","n","MAN",'master',submenuQry_1);
				var submenuList=getResultRowData.split("#");
				for(var submenuCnt=1;submenuCnt<submenuList.length-1;submenuCnt++)
				{
					var submenu=submenuList[submenuCnt].split("~");
					submenu=submenu[0];
					stm_aix("p0i0","p0i0",[0,submenu+"->","","",-1,-1,0,"","_self","","","","",0,0,0,"","",7,7,0,0,1,"#FFFFFF",1,"#FFFFFF",1,"","",3,3,0,0,"#FFFFFF","#FFFFFF","#000000","#000000","Normal 10pt Verdana","Normal 10pt Verdana"],0,0);
					stm_bpx("p0","p0",[1,2]);
					var progQry_1=progQry;
					progQry_1=progQry_1.replace("%dha_mainmenu","'"+mainmenu+"'");
					progQry_1=progQry_1.replace("%dha_submenu","'"+submenu+"'");
					progAddinMenu(progQry_1);
					//stm_ep();
				}//end for(var submenuCnt=1;submenuCnt<submenuList.length-1;submenuCnt++)
			}//end if(Number(getResultData)!=0)
		}//end if(!isBlank(submenuQry))
		var progQry_1=progQry;
		progQry_1=progQry_1.replace("%dha_mainmenu","'"+mainmenu+"'");
		progQry_1=progQry_1.replace("%dha_submenu","''");
		progAddinMenu(progQry_1);
	}//end for(var mainmenuCnt=1;mainmenuCnt<mainmenuList.length-1;mainmenuCnt++)
	
	stm_ep();
}

function progAddinMenu(progQry)
{
	
	var progQry_1=progQry;
	newExecuteQuery('test','test',"jsplib/exeLoadData.jsp","n","MAN",'master',progQry_1);
	var progQryList=getResultRowData.split("#");
	for(var progQryCnt=1;progQryCnt<progQryList.length-1;progQryCnt++)
	{
		var prgNmList=progQryList[progQryCnt].split("~");
		var prgh_code=prgNmList[0];
		var prgh_desc=prgNmList[1];
		var prgh_progfilename=prgNmList[2];
		var prgh_module=prgNmList[3];
		var mainmenu=prgNmList[4];
		var submenu=prgNmList[5];
		stm_aix("p0i0","p0i0",[0,getMenuTitle(prgh_code,prgh_desc),"","",-1,-1,0,"../"+prgh_module+"/jspservlet/"+prgh_progfilename]);
	}//end for(var progQryCnt=1;progQryCnt<progQryList.length-1;progQryCnt++)
   stm_ep();
}

function createMenuStr(menutextobj,mainmenuQry,submenuQry,progQry,mainmenuColNm,submenuColNm)
{
	newExecuteQuery('test','test',"jsplib/exeLoadData.jsp","n","MAN",'master',mainmenuQry);
	//alert(getResultRowData);
	var mainmenuList=getResultRowData.split("#");
	for(var mainmenuCnt=1;mainmenuCnt<mainmenuList.length-1;mainmenuCnt++)
	{
		var mainmenu=mainmenuList[mainmenuCnt].split("~");
		if(mainmenu!="")
		{
			mainmenu=mainmenu[0];
			menutextobj.value=menutextobj.value+"<li>"+mainmenu+"<ul>";
			if(submenuQry!="")
			{
				var submenuQry_1=submenuQry;
				submenuQry_1=submenuQry_1.replace("%"+mainmenuColNm,"'"+mainmenu+"'");
				var submenuQryCnt="select count("+submenuColNm+") cnt from("+submenuQry_1+")";
				newExecuteQuery('test','test',"jsplib/exeLoadData.jsp","n","MAN",'master',submenuQryCnt);
//				alert(getResultData);
				if(Number(getResultData)!=0)
				{
					newExecuteQuery('test','test',"jsplib/exeLoadData.jsp","n","MAN",'master',submenuQry_1);
					var submenuList=getResultRowData.split("#");
					var submenuStr="";
					for(var submenuCnt=1;submenuCnt<submenuList.length-1;submenuCnt++)
					{
						var submenu=submenuList[submenuCnt].split("~");
						submenu=submenu[0];
						if(submenu!="")
						{
							submenuStr=submenuStr+"<li>"+submenu+"<ul>";
							var progQry_1=progQry;
							progQry_1=progQry_1.replace("%"+mainmenuColNm,"'"+mainmenu+"'");
							progQry_1=progQry_1.replace("%"+submenuColNm,"'"+submenu+"'");
							submenuStr=progAddinMenuStr(progQry_1,submenuStr);
							submenuStr=submenuStr+"</ul></li>";
							//alert("submenuStr="+submenuStr);
						}//end if(submenu!="")
					}//end for(var submenuCnt=1;submenuCnt<submenuList.length-1;submenuCnt++)
					menutextobj.value=menutextobj.value+submenuStr;
				}//end if(Number(getResultData)!=0)
			}//end if(submenuQry!="")
			var progQry_1=progQry;
			progQry_1=progQry_1.replace("%"+mainmenuColNm,"'"+mainmenu+"'");
			progQry_1=progQry_1.replace("%"+submenuColNm,"''");
			var menuStr="";
			menuStr=progAddinMenuStr(progQry_1,menuStr);
			menutextobj.value=menutextobj.value+menuStr
			menutextobj.value=menutextobj.value+"</li></ul>"
		}//end if(mainmenu!="")
	}//end for(var mainmenuCnt=1;mainmenuCnt<mainmenuList.length-1;mainmenuCnt++)
	
	return menutextobj.value;
}
function progAddinMenuStr(progQry,menuStr)
{
	var progQry_1=progQry;
	newExecuteQuery('test','test',"jsplib/exeLoadData.jsp","n","MAN",'master',progQry_1);
	var progQryList=getResultRowData.split("#");
	for(var progQryCnt=1;progQryCnt<progQryList.length-1;progQryCnt++)
	{
		var prgNmList=progQryList[progQryCnt].split("~");
		var prgh_code=prgNmList[0];
		var prgh_desc=prgNmList[1];
		var prgh_progfilename=prgNmList[2];
		var prgh_module=prgNmList[3];
		var mainmenu=prgNmList[4];
		var submenu=prgNmList[5];
		if(prgh_code!="")
		{
			//appendMenu("","",menuUL,"ul");
			var pathval="<li><a href='"+"../"+prgh_module+"/jspservlet/"+prgh_progfilename+"'>"+prgh_desc+"</a></li>";
			menuStr=menuStr+pathval;
			//appendMenu(pathval,prgh_desc,menuUL,"li");
		}
	}//end for(var progQryCnt=1;progQryCnt<progQryList.length-1;progQryCnt++)
  // appendMenu("","",menuUL,"ul");
  return menuStr;
}

function flagAndFocusSet(tableType,fieldName,alertmsg1,alertmsg2,alertmsg3,but)
{

	//event.preventDefault();
	browserName=navigatorName();
	var butVal=true;
	fieldObject="X";//document.getElementById("Return");
	fieldObjectId=fieldName;
	validFlag=1;
	validFieldFlag=1;
	if(!isBlank(alertmsg1) || !isBlank(alertmsg2) || !isBlank(alertmsg3))
	{
		butVal=showAlert(alertmsg1,alertmsg2,alertmsg3,but);
	}
	//event.preventDefault();
	if(tableType=="master")
	{
		//alert(fieldObjectId+"==="+currentObject.id);
		//currentObject=document.getElementById(fieldName);
		if(!isBlank(fieldName))
		{
			document.getElementById(fieldName).focus();
		}
	}
	else if(tableType=="detail")
	{
		if(!isBlank(fieldName))
		{
			fieldObjectId=fieldName;
			var columnNumber=getColumnNo(gridObject,fieldObjectId);
			if(gridObject.doesRowExist(selRowId))
			{
				gridObject.callEvent("onEditCell",[1,selRowId,columnNumber]);
				gridObject.selectCell(selRowId,columnNumber,false,false,true);
			}
		}
	}
	if(browserName!='IE')
	{
		if(butVal && but==2)
		{
			validFlag=0;
			validFieldFlag=0;
			return true;
		}
		else
		{
			validFlag=1;
			validFieldFlag=1;
		}
	}
	//event.preventDefault();
	return true;
}

function navigatorName() 
{
		var ua = navigator.userAgent, tem, M = ua.match(/(opera|chrome|safari|firefox|msie|trident(?=\/))\/?\s*(\d+)/i) || [];
		if (M[1].indexOf("Trident")==0) {
			tem = /\brv[ :]+(\d+)/g.exec(ua) || [];
			//return 'IE ' + (tem[1] || '');
			//return { name: 'IE ', version: (tem[1] || '') };
			return 'IE';
		}

		if (M[1] === 'Chrome') {
			tem = ua.match(/\bOPR\/(\d+)/);
			//if (tem != null) return 'Opera ' + tem[1];
			if (tem != null) 
			{ 
				//return { name: 'Opera', version: tem[1] }; 
			}
			return 'Chrome';
		}
		if (M[1] === 'Firefox') {
			tem = ua.match(/\bOPR\/(\d+)/);
			//if (tem != null) return 'Opera ' + tem[1];
			if (tem != null) 
			{ 
				//return { name: 'Opera', version: tem[1] }; 
			}
			return 'Firefox';
		}

		/*M = M[2] ? [M[1], M[2]] : [navigator.appName, navigator.appVersion, '-?'];

		if ((tem = ua.match(/version\/(\d+)/i)) != null) {
			M.splice(1, 1, tem[1]);
		}
		//alert('Browser Name: ' + M.join(' and Version # '));
		//return M.join(' ');
		return 'Other';*/
		return "Other";
}

