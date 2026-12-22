//var calendarControl = new CalendarControl();
var reportStatus="P";
var errmsg = new Array();
var lastFieldName="";
var noOfTabels=0;
var showCal=0;
var helpKeyOne='F9';
var helpKeyTwo='F10';
var gdel_row_flg;
var lovquery="";
var baseurl=document.URL;
var projectName=baseurl.split("/");
projectName=projectName[3];
var localeName='english';
var englishFontName="Arial";
var englishFontSize="12px";
var englishFontWeight="Bold";
var localeFontName="Mangal";
var localeFontSize="12px";
var localeFontWeight="Normal";
var splitChar="`";
var projectNameLength=projectName.length;
var path=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";
var moduleName=baseurl.substring(path.length-1);
moduleName=moduleName.substring(0,moduleName.indexOf("/"));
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
}
catch(e)
{
	xmlFileDoc=document.implementation.createDocument("","",null);
	xmlFileObj=document.implementation.createDocument("","",null);
	xmlTreeDoc=document.implementation.createDocument("","",null);
}
var lov_bean = new Array();
var formPropertyArray = new Array(); // form proerty array 
var formPropertyValueArray = new Array(); // form proerty value array
var bean = new Array();
var xmlBean = new Array(); 
var tablePropertyArray = new Array(); // table proerty array 
var tablePropertyValueArray = new Array(); // table proerty value array
var allFieldPropertyArray = new Array(); // all field property array
var fieldPropertyArray = new Array();
var gridObjectArray = new Array();
var comboObjectArray = new Array();
var treeObjectArray=new Array();
var projectIni = new Array();
var dictLabelArray = new Array();
var localeTitleArray = new Array();
var localeArray = new Array();
var alt_bean = new Array();
var grid_bean = new Array();
var seq_bean = new Array();
//try
//{
var lbl_bean=new Array();
/*}
catch(e)
{
alert(e);
}*/
var xmlFileArray=new Array();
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

var authfld = 0;
var queryCode = "";
var propertyArray="";
var fromSave=0;
var prgType="";
var isrealallowflg = 0;
var mytimeout=10000;
var fmaskcol_map_str = "";
var file_exists_flg = 0;
var format_mask=' dd/mm/yyyy';
var procfailed=0;
var frameworkVersion=0;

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

function isblank(str)
{
    if (trim(str).length == 0)
       return true;
    else
       return false;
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
	
    testdate = RemoveSpaces(testdate);
    if (! contain_only(testdate,"./-~d"))
	{
		    //alert();
		    validFlag=1;
			validFieldFlag=1;
   			showAlert("1012^","","",1);
			return false;
	}

    testdate = replacestr(testdate,'.','/');
    testdate = replacestr(testdate,'-','/');
	
	//alert(testdate+"=========="+occurs(testdate,'/'));
    if (occurs(testdate,'/') != 2)
	{		
		    validFlag=1;
			validFieldFlag=1;
			showAlert("1013^",format_mask,"",1);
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
//		alert("dd "+ dd+ " q --"+ q);
           }
           else if (cnt == 2)
           {  
              var mon = Number(testdate.substring(p,q));
//		alert("mon "+ Number(mon)+"--p--"+p+"-- q --"+ q);
              if (mon < 1 || mon > 12)
              {
				 validFlag=1;
				 validFieldFlag=1;
                 showAlert("1009^","","",1);
                 return false;
              }

              var yr = testdate.substr(q+1);
              if (yr.length != 4 || Number(yr) < 1900 || Number(yr) > 9999)
              {
				   validFlag=1;
				   validFieldFlag=1;
              	  showAlert("1010^","","",1);
				  return false;
              }
              	
              var r = testdate.indexOf('/');
              if (! (checkDateDays(yr, mon, testdate.substring(0,r))))
              {
		          validFlag=1;
			      validFieldFlag=1;
              	  showAlert("1011^","","",1);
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
	for(var i=0;i<val.length;i++)
	{
		if ((val.charAt(i)!=' ')&&(val.charAt(i)!="\t")&&(val.charAt(i)!="\n")&&(val.charAt(i)!="\r"))
		{
			
			return false;
		}
	}
	return true;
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
	var rtstr="";
	var fl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	var xmlIniName=fl+"/config/"+projectName+".xml";
	xmlobj=loadXmlFile(xmlIniName);
	if(!xmlobj)
	{
	  xmlIniName=fl+"/config/ini.xml";
	  xmlobj=loadXmlFile(xmlIniName);
	}
	var noOfTags=noOfTag(xmlobj);
	for(lbl=0;lbl<noOfTags;lbl++)
		{
		        var nameOfTag=firstLevelTagName(xmlobj,lbl);
		        var textOfNode=firstLevelNodeText(xmlobj,lbl,'null');
			if(nameOfTag == "username")
				rtstr=rtstr+textOfNode+"~";
			if(nameOfTag == "password")
				rtstr=rtstr+textOfNode+"~";
			if(nameOfTag == "path")
				rtstr=rtstr+textOfNode+"~";
		}
 	return rtstr;
}

function createFormBean(dictFile,xmlFile,LorGorT)
{
        //window.status = "start of function createFormBean ...........";
//		alert(window.ActiveXObject);
//		alert(window.XMLHttpRequest);
//        alert(xmlFile);
	xmlObj=loadXmlFile(xmlFile); 
//	alert(xmlObj)
	var dict_label="";
	if(LorGorT == "L")
	{
	        var noOfTags=noOfTag(xmlObj);
		for(lbl=0;lbl<noOfTags;lbl++)
		{
			//window.status = "createFormBean LorGorT='L' And lbl="+lbl;
			if(firstLevelTagName(xmlObj,lbl) == "labels")
			{
			        var noOfFirstLevelTags=noOfFirstLevelTag(xmlObj,lbl);
			        var lbli=0;
				for(var lblk=0;lblk<noOfFirstLevelTags;lblk++)
				{
			               // window.status = "createFormBean LorGorT='L' And lblk="+lblk;
					var lblstr = ''+lbli;
					var lbl_text="";
					try
					{
					  var labelId=secondLevelNodeText(xmlObj,lbl,lblk,"id");
					  lbl_bean[lblstr] = labelId;
					  lblstr = lblstr+'*'+lbli;
				    	  lbl_text = secondLevelNodeText(xmlObj,lbl,lblk,'null');
//					  alert(getNodeText(labelsObj,lblk));
					}
					catch(e){}
//					alert(lblstr+"--------"+lbl_text);
					lbl_bean[lblstr] =lbl_text;
					lbli = (lbli*1)+1;
				}
				break;
			}
		}
		set_hint();
		return lbl_bean;
	}
	
	if(LorGorT == "G")
	{
                //window.status = "createFormBean LorGorT='G'";
                var noOfTags=noOfTag(xmlObj);
		for(grd=0,grdi=0;grd<noOfTags;grd++)
		{
			if(firstLevelTagName(xmlObj,grd) == "gridlabels")
			{
				//window.status = "createFormBean LorGorT='G' And grd="+grd;
				var gstr = ''+grdi;
				var grid_id = firstLevelNodeText(xmlObj,grd,"id");
				grid_bean[gstr] = grid_id;
				gstr = gstr+'*'+grdi;
				var lblStr=firstLevelNodeText(xmlObj,grd,'null');
				lblStr=lblStr.split(",");
				var len=lblStr.length;
				var tblName=lblStr[len-2];
// start grid labels
					var lblStr1="";
					var tbCnt=0;
					var fldCnt=0;
					while(bean[''+tbCnt])
					{
					  if(bean[''+tbCnt]==tblName)
					  {
							while(lblStr[fldCnt])
							{
								//alert(lblStr[fldCnt]+"==="+fldCnt);
								
								var requiredStr="";
								var lovreqdStr="";
								if(bean[''+tbCnt+'*'+fldCnt] && fldCnt <len-2)
								{
								        
									var required=getPropertyValue(bean[""+tbCnt],bean[""+tbCnt+"*"+fldCnt],"required");
									var lovreqd=getPropertyValue(bean[""+tbCnt],bean[""+tbCnt+"*"+fldCnt],"lovreqd");
									if (required.toUpperCase()=='Y')
									{
										requiredStr='*';
									}
									if (lovreqd.toUpperCase()=='Y')
									{
										lovreqdStr='['+helpKeyOne+']';
									}
								}
								if(localeName!="english")
								   {
								     var localePromptId=getPropertyValue(tblName,bean[''+tbCnt+'*'+fldCnt],'localePromptId');
								     var localePrompt=getDictLabels(localePromptId);
								     if(localePrompt!="")
								     {
								       lblStr[fldCnt]=localePrompt;
								     }
								   }	   
								if (lblStr1=="")
								{
									lblStr1=lblStr[fldCnt]+requiredStr+lovreqdStr;
								}
								else
								{
									lblStr1=lblStr1+","+lblStr[fldCnt]+requiredStr+lovreqdStr;
								}
								fldCnt++;
							 }
						 	 break;
					   }
					   tbCnt++;
					 }
//end grid labels
//alert(lblStr1);
                             if(lblStr1=="")
                             {
				grid_bean[gstr] = firstLevelNodeText(xmlObj,grd,'null');
			     }
			     else
			     {
				grid_bean[gstr] = lblStr1;
			     }
			     var noOfTags=noOfTag(xmlObj);
				for(rd=0;rd<noOfTags;rd++)
				{
				        //window.status = "createFormBean LorGorT='G' And rd="+rd;
//				alert(firstLevelTagName(xmlObj,rd));
					if(firstLevelTagName(xmlObj,rd)== "gridcolumns")
					{
						//alert("grdcolumn");
						if(firstLevelNodeText(xmlObj,rd,"id")==grid_id)
						{
							gstr = gstr+'*'+grdi;
							grid_bean[gstr] = firstLevelNodeText(xmlObj,rd,'null');
						    //alert(grid_bean[gstr]);
						}
					}
				}
				grdi = (grdi*1)+1;
			}
		}
		return grid_bean;
	}
	if(LorGorT == "T")
	{
		if(localeName!="english")
		{
		   localeArray=setLocaleValues();
		   dictLabelArray = setDictLabels();
		   localeTitleArray = setLocaleTitles();
		   localeFontName=getLocaleValues(localeName,'fontFamily');
		}
		//alert(localeName);
		var fl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
		var alertsXml="alerts.xml";
		//var aTime=new Date();
		//aTime=aTime.getTime();
		if(localeName!="english")
		{
		  alertsXml=getLocaleValues(localeName,'alertsXml');
		}
 		fl = fl+"/config/"+alertsXml;
		xmlaltObj=loadXmlFile(fl); 
//		xmlChildObj=xmlaltObj.childNodes(0);
		var al=0;
		var alt="";
		var noOfTags=noOfTag(xmlaltObj);
		for(al=0;al<noOfTags;al++)
		{
			alt = firstLevelNodeText(xmlaltObj,al,"id");
			if(alt!="")
			{
			  var alertText=firstLevelNodeText(xmlaltObj,al,'null');
			  if(alertText!="")
			  {
			    alt_bean[alt]=unicodeToString(alertText);
			  }
			}
			//window.status=alt+"=alert=="+alt_bean[alt];
		}
		//var bTime=new Date();
		//bTime=bTime.getTime();
		//alert(aTime+"==="+bTime);

	//window.status = "createFormBean LorGorT='T'";
//	alert(alt_bean[1]);
//	alert(noOfTag(xmlObj));
		for(i=0,j=0,iseq=0;i<noOfTags;i++)
		{
		         //window.status = "createFormBean LorGorT='T' And iseq="+iseq;
		         var nameOfTag=firstLevelTagName(xmlObj,i);
//		         alert(nameOfTag);
		         try
		         {
			 formPropertyArray[''+i]=nameOfTag;
			 formPropertyValueArray[''+i]=firstLevelNodeText(xmlObj,i,'null');
			 }catch(e){}
			if(nameOfTag == "sequence")
			{			
				var seqstr = ''+iseq;
				seq_bean[seqstr] =firstLevelNodeText(xmlObj,i,"id");
				var noOfFirstLevelTags=noOfFirstLevelTag(xmlObj,i);
				for(kseq=0;kseq<noOfFirstLevelTags;kseq++)
				{
					if(secondLevelTagName(xmlObj,i,kseq) == "selqry")
					{
						seqstr = ''+iseq+'*'+iseq;
						seq_bean[seqstr] =secondLevelNodeText(xmlObj,i,kseq,'null');
					}
					else if(secondLevelTagName(xmlObj,i,kseq) == "updtqry")
					{
						seqstr = ''+iseq+'*'+iseq+'*'+iseq;
						seq_bean[seqstr] =secondLevelNodeText(xmlObj,i,kseq,'null');
					}
				}
				iseq = (iseq*1)+1;
			}

			if(nameOfTag == "table")
			{
				bean[j] = firstLevelNodeText(xmlObj,i,"id");
				xmlBean[j] = bean[j];
				noOfTabels++;
			//	alert(noOfFirstLevelTag(xmlObj,i));
				var noOfFirstLevelTags=noOfFirstLevelTag(xmlObj,i);
				for(k=0;k<noOfFirstLevelTags;k++)
				{
				        //window.status = "createFormBean LorGorT='T' And k="+k;
                                	try
                                	{
                                	  //var tbPrAr=secondLevelNodeText(xmlObj,i,k,'id');//tablePropertyArray[tblProStr]=secondLevelNodeText(xmlObj,i,k,'id');
                                	  var tbPrAr=secondLevelTagName(xmlObj,i,k);
                                	  if(tbPrAr)
                                	  {
                                	    var tblProStr= ''+j+'*'+k;
                                	    tablePropertyArray[tblProStr]=tbPrAr;
                                	    tablePropertyValueArray[tblProStr]=secondLevelNodeText(xmlObj,i,k,'null');
                                	  }
                                	}catch(e){}
					if(secondLevelTagName(xmlObj,i,k) == "fields")
					{
					        var lbl=0;
					        var noOfSecondLevelTags=noOfSecondLevelTag(xmlObj,i,k);
						for(l=0,m=0;l<noOfSecondLevelTags;l++)
						{
						        //window.status = "createFormBean LorGorT='T' And l="+l;
							var colstr = ''+j+'*'+m;
							var fieldNm=thirdLevelNodeText(xmlObj,i,k,l,"id");
							//alert(fieldNm);
							if(fieldNm!="")
							{
							    bean[colstr] = fieldNm;
								try
								{
									var fieldNmObject=document.getElementById(fieldNm);
									//alert(fieldNmObject.id);
								    if(fieldNmObject.type=="text" || fieldNmObject.type=="select-one" || fieldNmObject.type=="select-multiple" || fieldNmObject.type=="password" || fieldNmObject.type=="textarea")
								   {
									   lastFieldName=fieldNm;
								   }
									if(fieldNmObject.type=="select-one" || fieldNmObject.type=="select-multiple")
									{
										setSelectItemValue(fieldNmObject);
									}
								}catch(e){}
								//alert("lastFieldName=="+lastFieldName);
							    xmlBean[colstr]=bean[colstr];
							    var noOfThirdLevelTags=noOfThirdLevelTag(xmlObj,i,k,l);
								var dateFlag=1;
								var showClendar=1;
							    for(n=0,o=0;n<noOfThirdLevelTags;n++)
							    {
								//window.status = "createFormBean LorGorT='T' And n="+n;
								var propstr = ''+j+'*'+m+'*'+o;
								var propertyName=forthLevelTagName(xmlObj,i,k,l,n);
								if(propertyName)
								{
                                	allFieldPropertyArray[propstr]=propertyName;
									
                                    try
                                    {
									  var propertyValue=forthLevelNodeText(xmlObj,i,k,l,n,'null');
								      bean[propstr] = propertyValue;
/*
									  if(fieldNm=='slh_class')
									  {
									   alert(propstr+"==="+bean[propstr]+"==="+fieldNm+"==="+propertyName+"==="+propertyValue);
									  }
*/									  
									  if(propertyName=="mapToField")
									  {
									    mapToFieldString=mapToFieldString+fieldNm+"~"+bean[propstr]+",";
										//alert("mapToFieldString="+mapToFieldString);
									  }
  									  if(propertyName=="datatype" && propertyValue.toLowerCase()=="date")
                                      {
										  dateFlag=0;
									  }
  									  if(propertyName=="showCalendar" && propertyValue.toLowerCase()=="y")
                                      {
										  showClendar=0;
									  }
									  
								    }catch(e){}
									if(dateFlag==0 && showClendar==0)
									{
										var fieldId=document.getElementById(fieldNm);
		 								fieldId.onkeypress=function() {//doOnFieldFocus(fieldId);
										showCalendarControl(fieldId);};
	 								}
								  xmlBean[propstr]=bean[propstr];
								  o = (o*1)+1; 
								}
							     }
							m = (m*1)+1;
							}      
						}
					}
				}
				j = (j*1)+1;
			}
		}
        	//window.status = "end of function createFormBean ...........";
                var i=0;        	
/*        	
		var tbNo=0;
        	alert(bean[""+tbNo]);
        	while(bean[""+tbNo])
        	{
        	  var fieldNo=0;
       	          alert(bean[""+0]+"===="+bean[""+0+"*"+fieldNo]);
        	  while(bean[""+0+"*"+fieldNo])
        	  {
        	    var propNo=0;
        	    while(bean[""+0+"*"+fieldNo+"*"+propNo])
        	    {
        	      alert(allFieldPropertyArray[""+0+"*"+fieldNo+"*"+propNo]+"==="+bean[""+0+"*"+fieldNo+"*"+propNo]);
        	      propNo++;
        	    }
        	    fieldNo++;
        	    break;
        	  }
        	  tbNo++;
        	  break;
        	}
*/        	

		if(localeName!="english")
            {
		var setFont=setFontToCodeField(bean);
            }
		return bean;
	}
}

function set_hint()
{
        //window.status= "start of function set_hint ";
	var noOfTbl=0;
	var noLbl=0;
	while(bean[''+noOfTbl])
	{
	  var noOfFld=0;
	  var tableName=bean[''+noOfTbl];
          if(tableName.toLowerCase()!='sequences_mst_gen')
	  {
		  while(bean[''+noOfTbl+'*'+noOfFld])
		  {
        			//window.status= "In function set_hint tableName="+tableName+"==fieldName="+bean[''+noOfTbl+'*'+noOfFld];
				var fieldLabel="";
				var hint="";
				var fldNM = bean[''+noOfTbl+'*'+noOfFld];
				var required=getPropertyValue(bean[noOfTbl],trim(fldNM),"required").toLowerCase();
				var lovreqd=getPropertyValue(bean[noOfTbl],trim(fldNM),"lovreqd").toLowerCase();

				//alert(fldNM);
				if (getPropertyValue(bean[noOfTbl],trim(fldNM),"hint"))
				{
					hint=getPropertyValue(bean[noOfTbl],trim(fldNM),"hint");
					try
					{
					document.getElementById(fldNM).title=hint;
					}
					catch(e){}
				}
				try
				{
				   fieldLabel=lbl_bean[noLbl+"*"+noLbl];
				   if(lbl_bean[noLbl+"*"+noLbl])
				   {
					  if(localeName!="english")
					   {
					    var labelId=getPropertyValue(bean[noOfTbl],trim(fldNM),"localePromptId").toLowerCase();
					    if(labelId!="")
					    {
					      var localeFieldLabel=getDictLabels(labelId);
					      
					      if(localeFieldLabel!="")
					      {
					        lbl_bean[noLbl+"*"+noLbl]=localeFieldLabel;
					        fieldLabel=localeFieldLabel;
					       }
					    }
					   }
					   if(required=='y')
					   {
						   fieldLabel=fieldLabel+"*";
					   }
					   if(lovreqd=='y')
					   {
						   fieldLabel=fieldLabel+"["+helpKeyOne+"]";
					   }
					   document.getElementById(lbl_bean[noLbl]).innerHTML=fieldLabel;
				   }
				}
				catch(e){}
			  noOfFld++;
			  noLbl++;
			}
	  }
	  noOfTbl++;
	}
    //window.status= "end of function set_hint ";
}

function showAlert(id,msg1,msg2,but)
{
//	alert(id+"==="+msg1+"==="+msg2+"==="+but);
	var msgText="";
	msgText= create_Text(id);
	msgText = trim(msgText)+ create_Text(msg1);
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
	}
	else
	{
		//alert(baseurl);
	   	var localeAlertWindow = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
		//var localeAlertWindow ="http://172.100.30.23:8085/SCHOOL";
		//alert(localeAlertWindow);
	   	localeAlertWindow = localeAlertWindow+"/jsplib/localeAlert.jsp";
/*	   	localeAlertWindow=localeAlertWindow+"?alertButton="+but+"&alertText="+msgText+"&ok="+getDictLabels('ok');
	   	localeAlertWindow=localeAlertWindow+"&okcancel="+getDictLabels('okcancel');
	   	localeAlertWindow = localeAlertWindow +"&localeFontName="+localeFontName+"&localeFontSize="+localeFontSize;
		*/
		
		var localeAlertObj=new Object();
		localeAlertObj.alertButton=but;
		localeAlertObj.alertText=msgText;
		var oklabel=getDictLabels('ok');
		if(oklabel!="")
		{
		 localeAlertObj.ok=oklabel;
		}
		else
		{
		 localeAlertObj.ok="Ok";
		}
		var okcancellabel=getDictLabels('okcancel');
		if(okcancellabel!="")
		{
		 localeAlertObj.okcancel=okcancellabel;
		}
		else
		{
		 localeAlertObj.okcancel="Cancel";
		}
//	   	alert(localeAlertWindow);
	   	var retval = window.showModalDialog(localeAlertWindow,localeAlertObj,"dialogHeight:150px; dialogWidth:500px; dialogTop:300; dialogLeft:350; edge:Sunken; center:yes; resizable:no; dialogStatus:no; scroll:no;");
		val=retval.retstr;
	}
	return val;
}

function oldShowAlert(id,msg1,msg2,but)
{
//	alert(id+"==="+msg1+"==="+msg2+"==="+but);
	var msgText="";
	msgText= create_Text(id);
	msgText = trim(msgText)+ create_Text(msg1);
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
	}
	else
	{
		//alert(baseurl);
	   	var localeAlertWindow = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
		//var localeAlertWindow ="http://172.100.30.23:8085/SCHOOL";
		//alert(localeAlertWindow);
	   	localeAlertWindow = localeAlertWindow+"/jsplib/localeAlert.jsp";
/*	   	localeAlertWindow=localeAlertWindow+"?alertButton="+but+"&alertText="+msgText+"&ok="+getDictLabels('ok');
	   	localeAlertWindow=localeAlertWindow+"&okcancel="+getDictLabels('okcancel');
	   	localeAlertWindow = localeAlertWindow +"&localeFontName="+localeFontName+"&localeFontSize="+localeFontSize;
		*/
		
		var localeAlertObj=new Object();
		localeAlertObj.alertButton=but;
		localeAlertObj.alertText=msgText;
		var oklabel=getDictLabels('ok');
		if(oklabel!="")
		{
		 localeAlertObj.ok=oklabel;
		}
		else
		{
		 localeAlertObj.ok="Ok";
		}
		var okcancellabel=getDictLabels('okcancel');
		if(okcancellabel!="")
		{
		 localeAlertObj.okcancel=okcancellabel;
		}
		else
		{
		 localeAlertObj.okcancel="Cancel";
		}
//	   	alert(localeAlertWindow);
	   	var retval = window.showModalDialog(localeAlertWindow,localeAlertObj,"dialogHeight:150px; dialogWidth:500px; dialogTop:300; dialogLeft:350; edge:Sunken; center:yes; resizable:no; dialogStatus:no; scroll:no;");
		val=retval.retstr;
	}
	return val;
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
				//var altText=xmlChildObj.getElementsByTagName("a"+div1[st])[0].text;
				//ret_text = ret_text+"  "+altText;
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
 //window.status = "  start of function validate function with fieldName = "+fieldName;
 //alert(fieldObjectId);
 var tableName=getTableName(fieldName);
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
 if(tableType=='master' && Number(frameworkVersion)>0)
 {
   var propertyValue=getPropertyValue(tableName,fieldName,"case_restriction").toLowerCase();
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
	var abc=document.getElementById(bean[tableNo+"*"+fieldNo]).value;
	var promtValue="";
	var createLabelBeanValue="";
	createLabelBeanValue=getFormPropertyValue("createLabelBean");
	if(createLabelBeanValue==null)
	{
		createLabelBeanValue='y';
	}
	if(frameworkVersion==0 || createLabelBeanValue=='y')
	{
	   promtValue=lbl_bean[fieldNo+"*"+fieldNo];
	}
	else
	{
		var promtIdValue=getPropertyValue(tableName,fieldName,"prompt_id");
		promtValue=document.getElementById(promtIdValue).innerHTML;
	}
	fieldLabel=promtValue;//lbl_bean[fieldNo+"*"+fieldNo];
 }
 catch(e){}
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
// alert(fieldMapQuery);
 if (fieldMapQuery!="" && fieldValue!="" && tri==true && Number(frameworkVersion)>0)			
 {
      if(tableType=='master')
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
		//window.status = "in validateField function check property ="+fieldPropertyName;
		var fieldPropertyValue=trim(getPropertyValue(tableName,fieldName,fieldPropertyName).toLowerCase());
		var tableType=getPropertyValue(tableName,'','type').toLowerCase();
		var propertyNameStr=",highest_value,lowest_value,";
		if(propertyNameStr.indexOf(","+fieldPropertyName+",")!=-1 && fieldPropertyValue!="")
		{
			if(tableType=="master")
			{
				try
				{
					fieldPropertyValue=document.getElementById(fieldPropertyValue).value;
				}catch(e){}
			}
			else
			{
				try
				{
					var gridObject=getGridObject(tableName);
					var  selRowId=gridObject.getSelectedId();
					var  selCellIndex=getColumnNo(gridObject,fieldPropertyValue);
					fieldPropertyValue=gridObject.cells(selRowId,selCellIndex).getValue();
				}
				catch(e){}
			}
		}
		var fieldRequiredPropertyValue=getPropertyValue(tableName,fieldName,'required').toLowerCase();
		var fieldDataTypePropertyValue=getPropertyValue(tableName,fieldName,'datatype').toLowerCase();
		/*if(fieldPropertyName=="not_allowed_char")
		{
			fieldPropertyValue="~!#&|<>^{}[]";
		}*/
//	alert(validFieldFlag+"==="+fieldName+"=="+fieldValue+"==="+tableName+"==="+fieldPropertyName+fieldPropertyValue);
		if(fieldPropertyValue!="")
		{
			if (fieldPropertyName=='required' && fieldPropertyValue=="y") 
			{
			   if (isNull(fieldValue)||isBlank(fieldValue))
				{
					validFlag=1;
					validFieldFlag=1;
					showAlert(fieldLabel,"8^","",1);
					if(tableType=="master")
					{
					   document.getElementById(fieldName).focus();
					}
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
							validFlag=1;
							validFieldFlag=1;
							showAlert(fieldLabel,"500^","",1);
							if(tableType=="master")
							{
							   document.getElementById(fieldName).focus();
							}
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
						validFlag=1;
						validFieldFlag=1;
						showAlert(fieldLabel,"501^","",1);
						if(tableType=="master")
						{
						   document.getElementById(fieldName).focus();
						}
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
							format_mask=' dd/mm';
						}
						else
						{
							format_mask=' dd/mm/yyyy';
						}
						if (fieldRequiredPropertyValue=="y" && (isNull(fieldValue) ||isBlank(fieldValue)))
						{
							validFlag=1;
						    validFieldFlag=1;
							showAlert(fieldLabel,"8^",format_mask,1);
							if(tableType=="master")
							{
							   document.getElementById(fieldName).focus();
							}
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
				       showAlert(fieldLabel," Minimum "+fieldPropertyValue,"3^",1);
						if(tableType=="master")
						{
						   document.getElementById(fieldName).focus();
						}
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
					showAlert(fieldLabel," Maximum "+fieldPropertyValue,"3^",1);
					if(tableType=="master")
					{
					   document.getElementById(fieldName).focus();
					}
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
					  validFlag=1;
					  validFieldFlag=1;
				      showAlert(fieldLabel,"504^",fieldPropertyValue,1);
						if(tableType=="master")
						{
						   document.getElementById(fieldName).focus();
						}
				      return false;
			      }
			  }
			  var dataTypeStr="date";
			  if (dataTypeStr.indexOf(fieldDataTypePropertyValue)!=-1)
			  {
			      var compValue=compareDate(fieldValue,fieldPropertyValue);
			      if (compValue==-1)
			      {
					  validFlag=1;
					  validFieldFlag=1;
				      showAlert(fieldLabel,"504^",fieldPropertyValue,1);
						if(tableType=="master")
						{
						   document.getElementById(fieldName).focus();
						}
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
					  validFlag=1;
					  validFieldFlag=1;
				      showAlert(fieldLabel,"505^",fieldPropertyValue,1);
						if(tableType=="master")
						{
						   document.getElementById(fieldName).focus();
						}
				      return false;
			      }
			  }
			  var dataTypeStr="date";
			  if (dataTypeStr.indexOf(fieldDataTypePropertyValue)!=-1)
			  {
			      var compValue=compareDate(fieldValue,fieldPropertyValue);
			      if (compValue==1)
			      {
					  validFlag=1;
					  validFieldFlag=1;
				      showAlert(fieldLabel,"505^",fieldPropertyValue,1);
						if(tableType=="master")
						{
						   document.getElementById(fieldName).focus();
						}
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
					  validFlag=1;
					  validFieldFlag=1;
				      showAlert(fieldLabel,"10^","",1);
						if(tableType=="master")
						{
						   document.getElementById(fieldName).focus();
						}
				      return false;
			    }
			 }
			if (fieldPropertyName=='not_allowed_char')//&& localeName=='english')
			{
				var str=fieldPropertyValue;
				var str1=str;
				var str2="";
				var invalidcharstr="~!#&|<>^{}[]";
				for(var strcnt=0;strcnt<str.length;strcnt++)
				{
				  var char1 = str1.substring(0,1);
				  if (invalidcharstr.indexOf(char1)==-1)
				  {
					str2=str2+char1;
				  }
				  str1=str1.replace(char1,'')
				}
				str2 = str2 + "~!#&|<>^{}[]";
				if (!notAllowedChars(fieldValue, str2) )
				{
					  validFlag=1;
					  validFieldFlag=1;
					  showAlert(fieldLabel,"6^",str2,1);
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
					     validFlag=1;
					     validFieldFlag=1;
						showAlert("500^","","",1);
						if(tableType=="master")
						{
						   document.getElementById(fieldName).focus();
						}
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
		var baseurl=document.URL;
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
	xmlSecObjDoc =loadXmlFile(fl);
	var CtrlFrmHid =new Array();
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
	if(xmlSecObjDoc)
	{
		if(firstLevelNodeText(xmlSecObjDoc,0,"no") == 0 )
		{
			if(firstLevelTagName(xmlSecObjDoc,0) == "row")
			{
			//alert("1");
				var NoOfFrmFields = CtrlFrm.length;				
								//alert("2");
				// to get number of fields on form
				var valuerows = noOfFirstLevelTag(xmlSecObjDoc,0);
				for(var j=0;j<valuerows;j++)
				{
					var NoOfFrmFields = CtrlFrm.length;
					var fld=secondLevelNodeText(xmlSecObjDoc,0,j,"id");
					var val=secondLevelNodeText(xmlSecObjDoc,0,j,'null');
					var fldId="";
					//alert("fld----"+fld+" value----"+val);
					//alert("NoOfFrmFields="+NoOfFrmFields);
					cmbLen = noOfSecondLevelTag(xmlSecObjDoc,0,j);	// if combo then no of options
					if(val =='null' || val =="")
					{
						val="";
					}
					/*try
					{
						fldId=document.getElementById(fld.toLowerCase());
						fldHidId=document.getElementById(fld.toLowerCase()+"_hid");
						fldId.value=val;
						fldHidId.value=val;
					}
					catch(e){}
					try
					   {
						if((fld.toUpperCase()).indexOf("ENTRYSTATUS")!=-1)
						{
							if(val=='A')
							{
							document.getElementById("dummyentrystatus").value='Authorised';
							document.getElementById("entrystatus").value='A';
							}
							else if(val=='P')
							{
							document.getElementById("dummyentrystatus").value='Pending';
							document.getElementById("entrystatus").value='P';
							}
							else if(val=='R')
							{
							document.getElementById("dummyentrystatus").value='Rejected';
							document.getElementById("entrystatus").value='R';
							}
						}
						else if(fld.indexOf("ENTRYBY")!=-1)
						{
							document.getElementById("entryby").value=val;
						}
						else if(fld.indexOf("ENTRYDATE")!=-1)
						{
							document.getElementById("entrydate").value=val;
						}
						else if(fld.indexOf("AUTHBY")!=-1)
						{
							document.getElementById("authby").value=val;
						}
						else if(fld.indexOf("AUTHDATE")!=-1)
						{
							var oldVal = document.getElementById("authdate").value;
							document.getElementById("authdate").value=val;
						}
					    }catch(e){}
						try{
							var fieldName=fld.toLowerCase();
							var tableName=getTableName(fieldName);
							if (fldId.type == "select-one")
							{
								var populateQuery=getPropertyValue(tableName,fieldName,'populateQuery').toLowerCase();
								if(populateQuery!="")
								{
							           setPopulateValues(tableName,fieldName);

								}
								//alert(fldId.name+"=="+'table name='+tableName   +'field='+fieldName+"=populateQuery="+populateQuery);
								setIfSelOptByValue(fldId,val);
							}
							else if (fldId.type == "checkbox")
							{
								if (val == 'Y')
								{
									fldId.checked = true;
									fldHidId.value = true;
								}
								else
								{
									fldId.checked = false;
									fldHidId.value = false;
								}
							}
							else 
							{
								fldId.value = val;
								objId=fld.toUpperCase();
								if (objId.indexOf("ENTRYBY")!=-1 || objId.indexOf("AUTHBY")!=-1)
								{
								//alert(fld+"=="+CtrlFrm[k].id+"--"+val+"=oldEntryUser="+oldEntryUser);
									fldId.value = oldEntryUser;
								}
								if (objId.indexOf("ENTRYDATE")!=-1 || objId.indexOf("AUTHDATE")!=-1)
								{
									fldId.value = oldEntryDate;
								}
								fldHidId.value = val;
								var nameOfField=fld.toLowerCase()
								var mapToFieldStr=mapToFieldString.toLowerCase()
								var divObjectName=getPropertyValue(tableName,fieldName,'divObject');
								if(divObjectName!="")
								{
									var comboNo=getComboNo(fieldName);
									comboObjectArray[comboNo].setComboText(val);
								}
//						alert(mapToFieldStr+"==="+mapToFieldStr.indexOf("~"+nameOfField+",")+"==="+nameOfField);
								if (mapToFieldStr.indexOf("~"+nameOfField+",")!=-1)
								{
								
									 var itemNameStr=mapToFieldStr;
									 var itemName=itemNameStr.split(",");
									 for(var cntItem=0;cntItem<itemName.length;cntItem++)
									 {
										 var itemToMapStr=itemName[cntItem];
										 var itemToMap=itemToMapStr.split("~");
										// alert(itemToMap[1]+"===="+nameOfField);
										 if(itemToMap[1]==nameOfField)
										 {
											// alert(itemToMap[0]+"==="+document.getElementById(itemToMap[0]).length+"===="+itemToMap[1]+"===="+nameOfField);											
										 // if(document.getElementById(itemToMap[0]).length==1)
											 {
											    var tableName=getTableName(CtrlFrm[k].id);
											    setPopulateValues(tableName,itemToMap[0]);
											 }
											 var selectMupltiple=setMultipleValues(itemToMap[0],nameOfField);
											 break;
										 }
									 }
								}					
							}
						}catch(e){}*/
					for(var k = 0 ; k<NoOfFrmFields; k++)
					{
        					//window.status = "start function SetVal CtrlFrm[k].id="+CtrlFrm[k].id;
							//alert(CtrlFrm[k].id+"  "+fld+"  "+CtrlFrm[k].type);
						if(fld.toUpperCase() == (CtrlFrm[k].id).toUpperCase() && CtrlFrm[k].type !="button") //&&  val !=""
						{
					        var tableName=getTableName(fld.toLowerCase());
					        //var propertyValue=getPropertyValue(tableName,fld,"copy_value_from").toUpperCase();
					   try
					   {
						if((fld.toUpperCase()).indexOf("ENTRYSTATUS")!=-1)
						{
							if(val=='A')
							{
							document.getElementById("dummyentrystatus").value='Authorised';
							document.getElementById("entrystatus").value='A';
							}
							else if(val=='P')
							{
							document.getElementById("dummyentrystatus").value='Pending';
							document.getElementById("entrystatus").value='P';
							}
							else if(val=='R')
							{
							document.getElementById("dummyentrystatus").value='Rejected';
							document.getElementById("entrystatus").value='R';
							}
						}
						else if(fld.indexOf("ENTRYBY")!=-1)
						{
							document.getElementById("entryby").value=val;
						}
						else if(fld.indexOf("ENTRYDATE")!=-1)
						{
							document.getElementById("entrydate").value=val;
						}
						else if(fld.indexOf("AUTHBY")!=-1)
						{
							document.getElementById("authby").value=val;
						}
						else if(fld.indexOf("AUTHDATE")!=-1)
						{
							var oldVal = document.getElementById("authdate").value;
							document.getElementById("authdate").value=val;
						}
					    }catch(e){}
						try
						{
							CtrlFrmHid[k]=document.getElementById("hid_"+fld);
						}
						catch(e){}
						try{
							var fieldName=CtrlFrm[k].id;
							var tableName=getTableName(fieldName);
							//alert(CtrlFrm[k].type+"==="+fieldName+"==="+CtrlFrm[k].id);
							if (CtrlFrm[k].type == "select-one")
							{
								var populateQuery=getPropertyValue(tableName,fieldName,'populateQuery').toLowerCase();
								//alert("populateQuery="+populateQuery);
								if(populateQuery!="")
								{
							           setPopulateValues(tableName,fieldName);

								}
								//alert('table name='+tableName   +'field='+fieldName);
								setIfSelOptByValue(CtrlFrm[k],val);
								CtrlFrmHid[k].value=val;
							}
							else if (CtrlFrm[k].type == "checkbox")
							{
								if (val == 'Y')
								{
									CtrlFrm[k].checked = true;
									CtrlFrmHid[k].value = true;
								}
								else
								{
									CtrlFrm[k].checked = false;
									CtrlFrmHid[k].value = false;
								}
							}
							else 
							{
								//alert(k+"==="+CtrlFrm[k].id+"==="+val+"===="+CtrlFrm[k].type);
								CtrlFrm[k].value = "";
								CtrlFrm[k].value = val;
								//alert(val+"===="+CtrlFrm[k].id);
								objId=(CtrlFrm[k].id).toUpperCase();
								if (fld.indexOf("ENTRYBY")!=-1 || fld.indexOf("AUTHBY")!=-1)
								{
								//alert(fld+"=="+CtrlFrm[k].id+"--"+val+"=oldEntryUser="+oldEntryUser);
									CtrlFrm[k].value = oldEntryUser;
								}
								if (fld.indexOf("ENTRYDATE")!=-1 || fld.indexOf("AUTHDATE")!=-1)
								{
									CtrlFrm[k].value = oldEntryDate;
								}
								CtrlFrmHid[k].value = "";
								CtrlFrmHid[k].value = val;
								var nameOfField=fld.toLowerCase()
								var mapToFieldStr=mapToFieldString.toLowerCase()
								var divObjectName=getPropertyValue(tableName,fieldName,'divObject');
								if(divObjectName!="")
								{
									var comboNo=getComboNo(fieldName);
									comboObjectArray[comboNo].setComboText(val);
								}
//						alert(mapToFieldStr+"==="+mapToFieldStr.indexOf("~"+nameOfField+",")+"==="+nameOfField);
								if (mapToFieldStr.indexOf("~"+nameOfField+",")!=-1)
								{
								
									 var itemNameStr=mapToFieldStr;
									 var itemName=itemNameStr.split(",");
									 for(var cntItem=0;cntItem<itemName.length;cntItem++)
									 {
										 var itemToMapStr=itemName[cntItem];
										 var itemToMap=itemToMapStr.split("~");
										// alert(itemToMap[1]+"===="+nameOfField);
										 if(itemToMap[1]==nameOfField)
										 {
											// alert(itemToMap[0]+"==="+document.getElementById(itemToMap[0]).length+"===="+itemToMap[1]+"===="+nameOfField);											
										 // if(document.getElementById(itemToMap[0]).length==1)
											 {
											    var tableName=getTableName(CtrlFrm[k].id);
											    setPopulateValues(tableName,itemToMap[0]);
											 }
											 var selectMupltiple=setMultipleValues(itemToMap[0],nameOfField);
											 break;
										 }
									 }
								}								
							}
						}
						catch(e){}
						break;
					    }
					}
				}
			}
		}
		if(objOfTblNmLib != null)
		{
			objOfTblNmLib.clearAll();
			objOfTblNmLib.loadXML(fl);
		}
	}
//	alert(2);
   //window.status = "end of function SetVal";
}

/*---------------------------------------------------------------------------------------------------
// JavaScript Document
//	var xmlObj= new ActiveXObject("Microsoft.XMLDOM");							// to losd the XML file

//	fld = xmlSecObj.childNodes(0).childNodes(0).getAttribute("id");					// to get the id from the XML
//	val = xmlSecObj.childNodes(0).childNodes(0).firstChild.text;					// to get the value from the XML
//	document.getElementById('t1').value=val;

// 	 Ctrl 		- is object of form 
//  .length 	- to get noumber of elements on the form
//  .id			- to get the id of element on the form	
---------------------------------------------------------------------------------------------------*/
function verifySetVal() 
{ 
       // window.status= "start of function verifySetVal with status ="+xmlSecDoc.readyState;
	// 0 Object is not initialized 
	// 1 Loading object is loading data 
	// 2 Loaded object has loaded data 
	// 3 Data from object can be worked with 
	// 4 Object completely initialized 
//	alert(xmlSecDoc.readyState);
	if (xmlSecDoc.readyState != 4) 
	{ 
	        //window.status= "end of function verifySetVal with status ="+xmlSecDoc.readyState;
		return false; 
	} 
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
		if((fldName == 'nill')&&(authfld == 0))
		{
			authfld = 1;
		}
	
	baseurl=document.URL;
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
			window.setTimeout(function()
									   { 
									   for(var resCnt=0;resCnt<=1000;resCnt++);
									   //window.status="in executeQuery function";
									   },10);
	 		var res = req.responseText;
			//alert(" processReqChange"+res);
			execute_qry_flg = 0;
			if(res.indexOf("Exception")==-1)
			{
//				if (fromSave==0)
				{
					execute_qry_flg = 1;
				}
				if(authfld == 1)
				{
					authfld = 2;
					if (exeQryFlag==1)
					{
						authChecking('1');
					}
				}
				
			}
			else
			{
				if(authfld == 1)
				{
					authfld = 2;
					if (exeQryFlag==0)
					{
						authChecking('0');
					}
				}
			}
			//to set the values the function is present in SetDbValuesFromXml.js
			if(glb_lov == "y")
			{
				if(res.toUpperCase().indexOf("EXCEPTION")==-1)
				{
				  call_lov(res);
				}
				else
				{
					 showAlert("3006^","","",1);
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
	//alert("lovfile="+lovfile);
	xmlObj=loadXmlFile(lovfile);
	for(i=0;i<noOfTag(xmlObj);i++)
	{
	        //window.status= "in function readlov i="+i;
		if(firstLevelTagName(xmlObj,i) == "lovquery")
		{
			if(lovquery == firstLevelNodeText(xmlObj,i,"id"))
			{
				for(k=0;k<noOfFirstLevelTag(xmlObj,i);k++)
				{
				    lov_bean[k] =secondLevelNodeText(xmlObj,i,k,'null');
				 }
			}
		}
	}
	if(localeName!="english")
	{
	  var colHeading=getLovColTitle(lovquery);
	  if(colHeading!="")
	  {
	     lov_bean[1]=colHeading;
	  }
	}
     if(key==helpKeyOne)
       {
       
		//alert("lovquery="+lovquery);
		//alert("valStr=="+valStr);
		if ((lovquery.indexOf('.xml')!=-1) || (lovquery.indexOf('.XML')!=-1))
		{
		  var xmlname = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+'/config/LOV/';
		  xmlname = '#'+xmlname+'/'+lovquery;
		  xmlname = '#'+lovquery;
		  lov_bean[0]=lovquery;
		  call_lov(xmlname);
		}
		else
		{
		  executeQuery(valStr,lovquery,lovname,"jsplib//loadData.jsp","y");
		}
		//alert("valStr=="+valStr);
	//	alert("lovquery=="+lovquery);
		
		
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
			  selectLovQuery=selectLovQuery.replace("%"+valCnt,"'"+valStrArray[valCnt-1]+"'");
		  }
		}
		
		callLovHelp(selectLovQuery,colhead,colwidth,lovFind);
	}
	//window.status= "end of function readlov";
}

function verifylovBean() 
{ 
	// 0 Object is not initialized 
	// 1 Loading object is loading data 
	// 2 Loaded object has loaded data 
	// 3 Data from object can be worked with 
	// 4 Object completely initialized 
	if (xmllovDoc.readyState != 4) 
	{ 
		return false; 
	} 
}

function creatLovXml(module,formName)
{
        //window.status= "start of function creatLovXml";
	var jspName="jsplib//loadLov.jsp";
//	var jspName=module+'//jspservlet//'+formName+".jsp";
	var path=document.URL;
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
			var retval = window.showModalDialog(lovfile,lov_array,"dialogHeight:400px; dialogWidth:400px; dialogTop:10; dialogLeft:10; edge:Sunken; center:yes; resizable:yes; dialogStatus:yes; scroll:yes;");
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
				var val_array = retvalstr.split(","); 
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
						grd_cl_flg = 1; 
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
	//window.status= "end of function call_lov";
}

function keyListener(key)
{
	ret_keyval = 0;
	var showLovFlag=false;
	var keyval ="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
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
	return key;
//	window.status="end keyListener key value ="+key+"=="+fieldObjectId+"==="+showLovFlag;
}

function getEvent(eventObj)
{
	if(window.event != null) 
	{
		eventObj=window.event;
	}
	else
		eventObj=window.e;
	{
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
/*************************************************************************************
       GET THE BASE URL (CURRENT URL)
       AND SUBSTRING THE URL TO GET TO THE LOCATION WHERE THE MENU IS STORED
       i.e. http://172.100.31.1:8081/ERP
       APPEND THE MENU PATH TO THE URL TO CALL THE MENU
       i.e. http://172.100.31.1:8081/ERP/menu/erpmenu.html
*************************************************************************************/
	//alert("in return to menu");
    var new_url ="";
    var windowNM = "";
    validFlag = 0;
    fieldObject=document.getElementById("Return");
    windowNM = window.dialogArguments;
	//alert(windowNM);
	validFieldFlag=1;
	var moduleUrl = document.URL;
 	if(showAlert("10049^","","",2))
     	{
		  window.clearTimeout(mytimeout);
		if(!windowNM)
		{
			//alert(1);
			if(window.opener)
			{
				window.close();
			}
			else
			{
				  new_url = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
				  try
				  {
				    moduleName=document.getElementById("module_name").value;
				  }catch(e){}
				  if (moduleName.indexOf('MIS')!=-1)
				   {
					  new_url = new_url+"/menu/mim_erpmenu.html";
				   }
				  else if(projectName.toUpperCase().indexOf('ERP')!=-1)
				   {
				   	  new_url = new_url+"/menu/"+moduleName.toLowerCase()+"_"+projectName.toLowerCase()+"menu.html";
				   }
				   else
				   {
					   new_url = new_url+"/menu/"+moduleName.toLowerCase()+"_menu.html";
				   }
				  // alert(new_url);
				   location.replace(new_url);
			}
		}
		else
		{
			window.close();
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
       // window.status="start of function setFormTitle";
	var windowNM = window.dialogArguments;
	//alert("windowNM="+windowNM);
	//alert("entryby="+(document.getElementById("entryby").value);
	if(!windowNM && document.getElementById("entryby").value=="null")
	{
	  return;
	}
		
	var new_url = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	if(baseurl.indexOf("MFNERP")!=-1)
	{
	  new_url = new_url+"/jsplib/MFNlogin.html"
	}
	else if(baseurl.indexOf("MFNHOERP")!=-1)
	{
	  new_url = new_url+"/jsplib/MFNlogin.html"
	}
	else if(baseurl.indexOf("DPSERP")!=-1)
	{
	  new_url = new_url+"/jsplib/DPSlogin.html"
	}
	else if(projectName.toLowerCase().indexOf("erp")!=-1)
	{
	  new_url = new_url+"/jsplib/"+projectName.toLowerCase()+"login.html";
	}
	else
	{
	  new_url = new_url+"/jsplib/login.html";
	}
		
	//alert("new_url="+document.getElementById("entryby").value);  
	
	if(document.getElementById("entryby").value=="null")
	{
		showAlert("10029^","","",1);
   		location.replace(new_url);
		
   	}
	
	
	
   	else
	{
		new_url = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
		var moduleUrl = document.URL;
	  	try
	  	{
	    	   moduleName=document.getElementById("module_name").value;
	  	}catch(e){}
		if (moduleName.indexOf("MIS")!=-1)
	   	   {
	 	  	new_url = new_url+"/menu/mim_erpmenu.html";
		   }
	        else if(projectName.toUpperCase().indexOf('ERP')!=-1)
	   	   {
			  new_url = new_url+"/menu/"+moduleName.toLowerCase()+"_"+projectName.toLowerCase()+"menu.html";
		   }
		    else
		   {
			   new_url = new_url+"/menu/"+moduleName.toLowerCase()+"_menu.html";
		   }
				
		 var progNmAuthStr = (document.getElementById("authstr").value).split("#");
		 var flag =0;
		if(baseurl.indexOf("MFNERP")!=-1 || baseurl.indexOf("MFNHOERP")!=-1 || baseurl.indexOf("DPSERP")!=-1)
		{
			for(var noprg=0;noprg<progNmAuthStr.length;noprg++)
			{
				var authstr1=progNmAuthStr[noprg];
				var authstr =progNmAuthStr[noprg].split("~");
				var authStr1="*"+authstr[0].toLowerCase()+"*";
				var formStr1="*"+((document.forms[0].id)).toLowerCase()+"*";
				if(authstr[0].indexOf(frmTitle)!=-1)
				{
				 flag=1;
				 frmTitle =authstr[0];
				 prgType=authstr[1];
				 break;
				}
			}
		        prgType=authstr[1];
			if (flag==0)
			{
				if (prgType=='R')
				{
					showAlert("You Do Not Have Autority","","",1);
					return 0;
				}

				else (prgType=='P' || prgType=='Q')
				{
					showAlert("10030^","","",1);
					location.replace(new_url);
					return 0;
				}
			}
			document.forms[0].frm_name.value=frmTitle;
		}
		else
		{
			//alert(progNmAuthStr);
			for(var noprg=0;noprg<progNmAuthStr.length;noprg++)
			{
				var authstr =progNmAuthStr[noprg].split("~");
				var authStr1="*"+authstr[0].toLowerCase()+"*";
				var formStr1="*"+((document.forms[0].id)+".jsp").toLowerCase()+"*";
				//alert("formStr1="+formStr1+"                  authStr1"+authStr1+"     authStr1.indexOf(formStr1)"+authStr1.indexOf(formStr1));
				if(authStr1.indexOf(formStr1)!=-1)
				{
					flag=1;
					frmTitle =authstr[1];
					document.getElementById("authstr").value=authstr[2];
					prgType=authstr[3];
					if(localeName!="english")
					{
						document.title=frmTitle;
						window.set_title=frmTitle;
						frmTitle=getLocaleTitles(document.forms[0].name);
					}
					document.forms[0].frm_name.value=frmTitle;
					break;
				}
			}
			if (flag==0)
			{
				if (prgType=='R')
				{
					showAlert("You Do Not Have Autority","","",1);
					return 0;
				}
				else (prgType=='P' || prgType=='Q')
				{
					showAlert("10030^","","",1);
					location.replace(new_url);
					return 0;
				}
			}
			var retval = authChecking("O");
			if (!retval)
			{
				if(prgType=='R') 
				{
					showAlert("You Do Not Have Autority Of View.","","",1);
					return 0;
				}
				else if(prgType=='Q') 
				{
					showAlert("10035^"," View ","",1);
				}
				else if (prgType=='P')
				{
					showAlert("10030^","","",1);
				}
				location.replace(new_url);
				return 0;
			}
			else
			{
				if(prgType=='R') 
				{
				    return 1;
				}
				if(windowNM != null)
				{
					document.forms[0].Reset.disabled = true;
				}
				document.forms[0].frm_name.value=frmTitle;
				gridButtonVisible(false);
			}
		}
		document.title=frmTitle;
	}
    newsession();
	/*var school_namestr = "SELECT SIM_NAME FROM SCHOOL_HDR";	
	newExecuteQuery('school_hdr','school_name',"jsplib/exeLoadData.jsp","n",'GEN','master',school_namestr);
	document.getElementById("school_name").innerHTML=getResultData;*/
	//alert(getResultData);
	
    return 1;
	//window.status="end of function setFormTitle";
}
function newsession()
{
   baseurl=document.URL;
   var path = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
   url=baseurl+"jsplib/connectionsession.jsp?baseurl="+path;
}

// process to executed on cell edited
function doOnCellEdit(stage,rowId,cellInd)					
{
       //window.status="start function doOnCellEdit"+stage;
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
	fieldObjectId=curE;
	//window.status= "stage ="+stage+"row="+rowId+"column="+this.getHeaderCol(cellInd);
	cellval=this.cells(rowId,cellInd).getValue();
        var tableName=this.getHeaderCol(nocol-2);
	var propertyValue=getPropertyValue(tableName,curE,"case_restriction");
	var propertyNo=getPropertyValue(tableName,curE,"case_restriction");
	var colType=gridObj.getColType(cellInd);
	//this.cell.style.fontFamily=englishFontName;
	if(stage == 1)
	{
		try{
		gridentflg = 1;
		glob_grid = grid_obj;
		glob_col = cellInd;
		glob_row = rowId;
		glob_tab = this.getHeaderCol(nocol-2);
		lov_grid_obj = this;
		}
		catch(e){}
	}
	else
	{
		gridentflg = 0;
		glob_col = -1;
		glob_row = -1;
		glob_tab = "";
		glob_grid = "";
		lov_grid_obj = "";
	}
	if(stage == 2)
	{	
         // window.status="in doOnCellEdit="+stage;
	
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
							//alert("cellval=="+cellval);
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
				}
				
				return cellval;
			}
		}
					
		this.editor=null;
		return cellval;
		
	}
//alert(stage+"---"+rowId+"---"+cellInd+"-----"+cellval+"****");
      // window.status="end function doOnCellEdit stage="+stage+"--rowId="+rowId+"--cellInd="+cellInd+"---cellval="+cellval+"****";

}


function validate_grid(gridobj,rowno,colno,colnm,colval)
{
        //window.status= "start function validate_grid";
	var status ="";
	gridObj=gridobj;
	ongrd = 1;
	fieldLabel = gridobj.getHeaderCol(colno);
    status=preValidation(gridobj,rowno,colno,colnm,colval);
	if (status)
	{
	//	ongrd = 0;
	   // cellval=colval;
		status=validate(colnm,colval);
		ongrd = 0;
		 if(status)
		 {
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
	window.status = "start of function total_grid_validate";
	var sv_flg =0;
	var grd_ary = grid_bean_str;
	var grd_fld_ary = grd_ary.split(",");
	save_grd_obj.editor=null;
	for(var isv=0;isv<save_grd_obj.getRowsNum();isv++)
	{	
		var rowId = save_grd_obj.getRowId(isv);
		save_grd_obj.selectRow(save_grd_obj.getRowIndex(rowId),true);
		var lst_colval = save_grd_obj.cells(rowId,save_grd_obj.getColumnCount()-1).getValue();
		if(lst_colval=="")
		{
			lst_colval="0";
		}
		if(lst_colval.indexOf("-1")==-1)
		{
			for(jsv=0;jsv<save_grd_obj.getColumnCount()-2;jsv++)
			{	
				var colid = grd_fld_ary[jsv];
				//window.status = "in function total_grid_validate of Validating Grid..........."+colid+"...."+isv;
				if (save_grd_obj.getColType(jsv)!="ro" )
				{
					var grd_cellval = save_grd_obj.cells(rowId,jsv).getValue();
					if(save_grd_obj.getColWidth(jsv)!=0)	
					{
						var valgrd = validate_grid_insave(save_grd_obj,rowId,jsv,colid,grd_cellval,isv);
						if(!valgrd)
						{
							sv_flg = 1;
							break;
						}
					}
				}
			}
			if(sv_flg == 1)
				break;
		}
	}
	//window.status = "end of function total_grid_validate";
	if(sv_flg == 1)
		return false;
	else
		return true;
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
	if(fieldValue.indexOf('.')==0)
	{
		showAlert("518^","","",1);
		return false;
	}
	if(fieldValue.length == 0)
		return true;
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

function generate_grid_data(gridobj)
{
	//window.status= "start of function generate_grid_data with exeQryFlag="+exeQryFlag;
	var nocol = gridobj.getColumnCount();
	var norows = gridobj.getRowsNum();
	execute_qry_flg=exeQryFlag;
	var grid_obj = gridobj.getHeaderCol(nocol-2);
	var tableName=grid_obj;
	var columnName="";
	var fieldName="";
	if(gridobj.getRowsNum()==0)
	{
		document.getElementById("hid_"+grid_obj).value = "nill~nill~nill";
		return ;
	}
	
   //Change for update
	if(execute_qry_flg == 1)
	{
		var chk_xmlfile = gridobj.cells(gridobj.getRowId(0),nocol-2).getValue();
		xmlObj=loadXmlFile(chk_xmlfile);
	}
	var grdcolstr = document.getElementById("hid_"+grid_obj).value;	
	grdcolstr = grdcolstr.split("#");

	var grd_fld_prop_str = grdcolstr[0].split(">");
	var grd_fld_str = grd_fld_prop_str[0].split(",");
	var grd_prop_main_str = grd_fld_prop_str[1].split("$");
	var grd_prop_str = grd_prop_main_str[0].split(",");

	var grd_pk_ind_str = grd_prop_main_str[1].split("|");
	var grd_pk_str = grd_pk_ind_str[0].split(",");
	var grd_ind_prop_str = grd_pk_ind_str[1].split("~");
	grd_pk_ind_str = grd_ind_prop_str[0].split(",");
	var grd_pk_prop_str = grd_ind_prop_str[1].split(",");
	var grd_dt_colstr = grdcolstr[1].split(",");
	var grid_data = "";
	var val_val = "";
	var lst_col_val = "";
	var updt_str = "";
	var del_str = "";
	var insrt_str = "";
	var i_flg = 0,u_flg = 0,d_flg = 0;
	var updt_flg=0,del_flg=0;
	var cpyval_atupdt = 0;
	for(ik=1,cl=0;ik<=norows;cl++,ik++)
	{
		temp_data = "";
		lst_col_val = gridobj.cells(gridobj.getRowId(cl),nocol-1).getValue();
		if((lst_col_val == 0) || (lst_col_val == ""))
		{
			for(j=0;j<grd_dt_colstr.length;j++)
			{
			        //window.status= "in function generate_grid_data and j="+j;
				val_val = gridobj.cells(gridobj.getRowId(cl),grd_dt_colstr[j]).getValue();
				val_val = create_valid_str(grd_prop_str[j],val_val);
				temp_data = temp_data + "," + val_val;
			}
			i_flg = 1;
			insrt_str = insrt_str + "}" + temp_data.substring(1,temp_data.length);
		}
		else
		{
			if(Number(lst_col_val.indexOf("-1"))>-1)
			{
				del_flg = 1;
				var new_val = lst_col_val.split(",");
				lst_col_val = new_val[0];
			}
			else
			{
				lst_col_val = lst_col_val;
			}
			temp_data = "";
			var key_str = "";
			for(r=0;r<noOfTag(xmlObj);r++)
			{
				//window.status= "in function generate_grid_data and r="+r;
				cpyval_atupdt = 0;
				if(firstLevelTagName(xmlObj,r)== "row")
				{
					if(lst_col_val == firstLevelNodeText(xmlObj,r,"id"))
					{
						updt_flg = 0;
						for(j=0;j<grd_fld_str.length;j++)
						{
						        fieldName=grd_fld_str[j].toLowerCase();
						        columnName=getPropertyValue(tableName,fieldName,"column_nm");
						        if(columnName=="" || frameworkVersion==0)
						        {
								   columnName=fieldName;
							    }
							for(rc=0;rc<noOfFirstLevelTag(xmlObj,r);rc++)
							{
							       // window.status= "in function generate_grid_data and rc="+rc;
								var xmlFieldName=trim(secondLevelNodeText(xmlObj,r,rc,"id")).toUpperCase();
								if( xmlFieldName == trim(fieldName).toUpperCase())
								{
									val_val = gridobj.cells(gridobj.getRowId(cl),grd_dt_colstr[j]).getValue();
									val_val=trim(create_valid_str(grd_prop_str[j],val_val));
									try
									{
										xml_val = secondLevelNodeText(xmlObj,r,rc,"null");
										xml_val=trim(create_valid_str(grd_prop_str[j],xml_val));
									}
									catch(e)
									{
										xml_val = 'null';
									}
									
									for(pk=0;pk<grd_pk_str.length;pk++)
									{
										if(trim(grd_pk_str[pk]) == columnName)
										{
											var dataType=getPropertyValue(tableName,fieldName,'datatype').toLowerCase();
											if(dataType=='date')
											{
											 key_str = key_str + " and to_date(to_char(" + grd_pk_str[pk]+" ,'dd/mm/yyyy'),'dd/mm/yyyy') "+ "=" + xml_val;
											}
											else
											{
											 key_str = key_str + " and " + grd_pk_str[pk] + "=" + xml_val;
											}
										}
									}
									if(del_flg == 1)
									{
										break;
									}
									else
									{
//										alert(val_val +"====="+ xml_val);
									     if(val_val != xml_val)
									     {
										temp_data = temp_data + "," + columnName + "=" + val_val;							
										// insert into modification trace start
										
										var propertyValue=getPropertyValue(tableName,fieldName,"modification_trace_required").toLowerCase();
										if (propertyValue=='y')
										{
										    var entryby=document.getElementById("entryby").value;
										    var entrydate=document.getElementById("entrydate").value;
										    var modtrace_val='INSERT INTO modtrace_gen ';
										    modtrace_val=modtrace_val+' (mod_table,mod_field,mod_oldval,';
										    modtrace_val=modtrace_val+' mod_newval,mod_entryby,mod_entrydate)';
										    modtrace_val=modtrace_val+" values('"+grid_obj+"','"+grd_fld_str[j]+"'";
										    modtrace_val=modtrace_val+","+create_valid_str(grd_prop_str[j],xml_val)+","+create_valid_str(grd_prop_str[j],val_val)+",'"+entryby;
										    modtrace_val=modtrace_val+"',to_date('"+entrydate+"','dd/mm/yyyy'))";
										    var modtrace_itemVal=document.getElementById("modtrace_gen").value;
										    document.getElementById("modtrace_gen").value=modtrace_itemVal+modtrace_val+"~";
										}
										// insert into modification trace end
										updt_flg = 1;
										if(cpyval_atupdt == 0)
										{
										  copyFromValueAtUpdate(gridobj,r);
										  cpyval_atupdt = 1;
										}
										break;
									     }
									}
								}
							}
						}
						if(del_flg == 1)
						{
							key_str = key_str.substring(5,key_str.length);
							del_str = del_str + "}" + key_str;
							d_flg = 1;
							del_flg = 0;
							break;
						}
						else
						{
							if(updt_flg == 1)
							{
								//alert(key_str);
								key_str = key_str.substring(5,key_str.length);
								updt_str = updt_str + "}" + temp_data.substring(1,temp_data.length) + ">" + key_str;
								u_flg = 1;
								break;
							}
						}
					}
				}
			}
		}
	}
	var gridFieldString=grd_fld_prop_str[0].split(",");
	if(Number(frameworkVersion)>=1)
	{
		for(var i=0;i<gridFieldString.length;i++)
		{
		   var columnName=getPropertyValue(tableName,gridFieldString[i],"column_nm");
		   if(columnName!="")
		   {
		     grd_fld_prop_str[0]=grd_fld_prop_str[0].replace(gridFieldString[i]+",",columnName+",");
		   }
		}
	}
	if(i_flg == 0)
	{
		insrt_str = "nill";
	}
	else if(i_flg == 1)	
	{
		insrt_str = grd_fld_prop_str[0] + "#" + insrt_str.substring(1,insrt_str.length);
	}
	if(u_flg == 0)
		updt_str = "nill";
	else if(u_flg == 1)	
		updt_str = updt_str.substring(1,updt_str.length);
	if(d_flg == 0)
		del_str = "nill";
	else if(d_flg == 1)	
		del_str = del_str.substring(1,del_str.length);
	grid_data = insrt_str + "~" + updt_str + "~" + del_str;
	document.getElementById("hid_"+grid_obj).value = grid_data;
	//alert(grid_data);
	//window.status= "end of function generate_grid_data";
}

function create_valid_str(data_prop,data_val)
{
	if(data_val == "")
		data_val = null;
	else
	{
		if(data_prop == "DATE")
		{
		   if (data_val.length<=5)
		   {
			data_val =data_val+"/2008";
		   }
//		   data_val = "to_char(to_date(\'"+ data_val +"\',\'dd/mm/yyyy\'))";
		   data_val = "to_date(\'"+ data_val +"\',\'dd/mm/yyyy\')";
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

function enableAll(FormObj)
{
    window.status="Start function enableAll";

	var elemnt = FormObj.elements;
	var in_str = "";
	var nooftbl = 0;
	var noofseq = 0;
	fromSave=1;
	execute_qry_flg=exeQryFlag;
	//alert(seq_bean[noofseq]);
	while(seq_bean[noofseq])
	{
		document.getElementById("hid_seq_"+seq_bean[noofseq]).disabled = false;
		document.getElementById("hid_seq_"+seq_bean[noofseq]).value = seq_bean[noofseq+'*'+noofseq+'*'+noofseq];
		noofseq = noofseq + 1;
	}

	while(bean[""+nooftbl])
	{
		nooftbl++;
	}
	var all_str_array = all_str.split("#");
	if(all_str_array[0].length > 0)
	{
		var mst_array = all_str_array[0].split(",");
		for(al=0;al<mst_array.length;al++)
		{
		        window.status= "in function enableAll and al="+al;
			for(tb=0;tb<nooftbl;tb++)
			{
			        window.status= "in function enableAll and tb="+tb;
				if("hid_"+bean[''+tb] == mst_array[al])
				{
					var fd = 0;
					var fld_str = "";
					var val_str = "";
					var pk_key_str = "";
					var upd_flg = 0;
					var tableName=bean[''+tb];
					while(bean[''+tb+'*'+fd])
					{
						var field = bean[''+tb+'*'+fd];
						window.status=" in function enableAll - table name ="+ tableName+ " and field name ="+ field;
						var save_req=getPropertyValue(tableName,field,"save_required").toLowerCase();
						var columnName=getPropertyValue(tableName,field,"column_nm").toLowerCase();
						if(columnName=="")
						{
						   columnName=field;
						}
						if(save_req == "y")
						{
						 
							var val = document.getElementById(field).value;
							var hidval = document.getElementById("hid_"+field).value;
							var val_val = "";
							var dataType=getPropertyValue(tableName,field,"datatype");
							val_val = create_valid_str(dataType.toUpperCase(),val);
							if(execute_qry_flg == 0)
							{
							       
							       if(Number(frameworkVersion)==0)
							       {
							         columnName=field;
							       }
							       fld_str = fld_str+ "," + columnName;
							       val_str = val_str + "," + val_val;
							}
							else
							{
//alert("field=="+field+"=val_val="+val_val+"=hidval="+hidval+"=val="+val);
//								if(val_val != hidval)
								if(val != hidval)
								{
									upd_flg = 1;
							                if(Number(frameworkVersion)==0)
							                {
							                  columnName=field;
							                }
									fld_str = fld_str + "," + columnName + "=" + val_val;
									// insert into modification trace start
									var propertyValue=getPropertyValue(tableName,field,"modification_trace_required").toLowerCase();
									if (propertyValue=='y')
									{
									
									  var entryby=document.getElementById("entryby").value;
									  var entrydate=document.getElementById("entrydate").value;
									  var modtrace_val='INSERT INTO modtrace_gen ';
									  modtrace_val=modtrace_val+' (mod_table,mod_field,mod_oldval,';
									  modtrace_val=modtrace_val+' mod_newval,mod_entryby,mod_entrydate)';
									  modtrace_val=modtrace_val+" values('"+bean[''+tb]+"','"+bean[''+tb+'*'+fd]+"'";
									  modtrace_val=modtrace_val+","+create_valid_str(dataType.toUpperCase(),hidval)+","+val_val+",'"+entryby;
									  modtrace_val=modtrace_val+"',to_date('"+entrydate+"','dd/mm/yyyy'))";
									  var modtrace_itemVal=document.getElementById("modtrace_gen").value;
									  document.getElementById("modtrace_gen").value=modtrace_itemVal+modtrace_val+"~";
									}
									// insert into modification trace end
								}
							}
						}
						if(execute_qry_flg == 1)
						{
								
						        var prk_value="";
						        prk_value=getPropertyValue(bean[''+tb],"","primary_key_fields");
						        if(frameworkVersion==0)
							{
							    columnName=field;
							}
						        if(prk_value=="" || prk_value==null)
						        {
						          prk_value=getPropertyValue(tableName,field,"primary_key");
						          prk_value=trim(prk_value.toLowerCase());
						        }
						        else
						        {
						           prk_value=trim(prk_value.toLowerCase());
						           if(prk_value.indexOf(columnName)!=-1)
						           {
						             prk_value="y";
						           }
						        }
							if(prk_value.toUpperCase() == "Y")
							{							
								pk_key_str = pk_key_str + " and " + columnName+ "=" + val_val;
							}
						}
						
						fd = (fd*1)+1;
					}
					fld_str = fld_str.substring(1,fld_str.length);
					if(execute_qry_flg == 0 && fld_str != "")
					{
						val_str = val_str.substring(1,val_str.length);
						var mst_insrt_str = "insert into "+mst_array[al].substring(4,mst_array[al].length)+" ( "+fld_str+" ) values ( "+val_str+" )";
					}
					else
					{
						if(upd_flg == 1 && fld_str != "")
						{
							pk_key_str = pk_key_str.substring(5,pk_key_str.length);
							var mst_insrt_str = "update "+mst_array[al].substring(4,mst_array[al].length)+" set "+ fld_str +" where "+ pk_key_str;
						}
						else
						{
							var mst_insrt_str = "nill";
						}
					}
					document.getElementById(mst_array[al]).value = mst_insrt_str;
					document.getElementById(mst_array[al]).disabled = false;
					break;
				}
			}
		}
	}
	if(all_str_array[1].length > 0)
	{
		var mst_array1 = all_str_array[1].split(",");
		//alert(mst_array1)
		//alert(mst_array1.length)
		
		for(al=0;al<mst_array1.length;al++)
		{
			document.getElementById(mst_array1[al]).disabled = false;
		}
	}
	if(document.getElementById("hid_all_str").value!="")
	{
	  document.getElementById("hid_all_str").disabled = false;
	}
	if(document.getElementById("hid_saveall_str").value!="")
	{
	  document.getElementById("hid_saveall_str").disabled = false;
	}

	var datetime= getDateTime("TODAY");
	var new_random = Math.random();
	new_random = Math.round(new_random*10000);
	var save_xml_name = FormObj.id + "_" + new_random + "_" + datetime + ".XML";
	document.getElementById("hid_saveall_str").value = save_xml_name;
	var hidas = document.getElementById("hid_all_str").value; 
	hidas = hidas + "$" + "hid_saveall_str";
	var beforSave=doOnBeforeSave();
//	alert("before submit");

	for(var saveCnt=0;saveCnt<8000;saveCnt++);
    FormObj.submit();
	for(var saveCnt=0;saveCnt<7000;saveCnt++);
	var dummyinsert="insert into USERS_MST_GEN(USM_INITIALS)values('Avinash')";
newExecuteQuery("","","jsplib//exeLoadData.jsp",'n','MAN',"master",dummyinsert);
var dummydelete="delete from USERS_MST_GEN where USM_CODE is null";
newExecuteQuery("","","jsplib//exeLoadData.jsp",'n','MAN',"master",dummydelete);
//	alert("after submit");
	//alert("before");
	var afterSave=doOnAfterSave();
	//alert("after");
    window.status="end function enableAll";
}

function saveSuccess()
{  
        //window.status="start function saveSuccess";
	
	var saveFile =baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"/config/tempxml/";
	var val_suc = 1
	var cvalueSaveSucess="nill";
	//var errmsg = new Array();
	var errNo = 0;
	
	saveFile=saveFile+document.getElementById("hid_saveall_str").value;
	while(val_suc)
	{
		var xmlSaveObj=loadXmlFile(saveFile);
		try
		{
			for(si=0;si<noOfTag(xmlSaveObj);si++)
			{
			       // window.status="in function saveSuccess and si="+si;
				if(firstLevelTagName(xmlSaveObj,si)== "success")
				{
					cvalueSaveSucess = firstLevelNodeText(xmlSaveObj,si,'null');
					if (cvalueSaveSucess=="Y")
					{
					   break;
					}
				}
				else if (firstLevelNodeText(xmlSaveObj,si,'null') != "nill")
				{
				 
			          errmsg[errNo] = firstLevelNodeText(xmlSaveObj,si,'null')+".";
			          errNo++;
				}
			}
			val_suc = 0;
		}
		catch(e)
		{
			val_suc = 1;
		}
	}
	if (cvalueSaveSucess=='N')
	{
		errmsg="Error - "+errmsg+"Other Details View ErrorLog In File -"+saveFile;
		showAlert("1512^",errmsg,"",1);
	}	
        //window.status="end function saveSuccess";
//	alert("====cvalueSaveSucess==="+cvalueSaveSucess);
        return cvalueSaveSucess;
}


function authChecking(saveCall)
{
  //window.status="start function authChecking";
  try{
       var authstr=document.getElementById("authstr").value;
	//alert("saveCall "+saveCall);
  var authStr = document.getElementById("authstr").value;
if (prgType == 'Q' || prgType == 'R' )
{
	if (authStr.indexOf('V')==-1 )
	{
//		showAlert("10035^"," View","",1);
		return false;
	}
  //window.status="end function authChecking";
   return true;
}
  if (saveCall=='O' || saveCall=='o')
  {
      if(authStr.indexOf('A')==-1 && authStr.indexOf('D')==-1 && authStr.indexOf('M')==-1 && authStr.indexOf('U')==-1 && authStr.indexOf('V')==-1)
      {
		return false;
      }
	  if(authStr.indexOf('D')==-1)
	  {
	      document.getElementById("Delete_Row").disabled = true;
//          document.getElementById("Delete_Row").style.display='none';
	  }
	  else if(authStr.indexOf('D')>=0)
	  {
	       document.getElementById("Delete_Row").disabled = false;
//          document.getElementById("Delete_Row").style.display='';
	  }

	  if ((authStr.indexOf('A')!=-1)||(authStr.indexOf('M')!=-1)||(authStr.indexOf('D')!=-1))
	  {
		document.getElementById("Save").disabled = false;
	  }
	  else
	  {
		document.getElementById("Save").disabled = true;
	  }
  }
  else if ((saveCall.indexOf('0')!=-1)||(saveCall.indexOf('1')!=-1))
  {
        if(saveCall == '0')
        {
	  if (authStr.indexOf('A')==-1)
	  {
		document.getElementById("Save").disabled = true;
                showAlert("10032^","","",1);
               return false;
	  }
	  else if(authStr.indexOf('A')>=0)
	  {
	       document.getElementById("Save").disabled = false;
	  }
	}
      else if (saveCall == '1')
       { 
       	if (authStr.indexOf('M')==-1)
       	{
		document.getElementById("Save").disabled = true;
       		showAlert("10033^","","",1);
       		return false;
	 }
	else if(authStr.indexOf('M')>=0 && saveCall == '1' )
	{
		 if (document.getElementById("ENTRYSTATUS").value == 'A')
		 {
		    document.getElementById("Save").disabled = true;
		 }
		else
		{
	        document.getElementById("Save").disabled = false;
		}
	  }
      }
  }
  else if (saveCall=='S' || saveCall=='s')
  {
	  if (authStr.indexOf('U')==-1)
	  {
		showAlert("10031^","","",1);
		return false;
	  }
  }
  //window.status="end function authChecking";
  return true;
 }
catch(e)
  {
       //window.status="end function authChecking";
       return true;
  }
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
	document.forms[0].Delete_Row.style.display = 'none';
	document.forms[0].First.style.display = trueFalse;
	document.forms[0].Previous.style.display = trueFalse;
	document.forms[0].Next.style.display = trueFalse;
	document.forms[0].Last.style.display = trueFalse;
	document.forms[0].Show_Tree.style.display = trueFalse;   	
	try
	{
		document.forms[0].Material_Movements.style.display = trueFalse;
		document.forms[0].Insert_Before.style.display = trueFalse;
	}	
	catch(e)
	{
	}
	document.forms[0].Run_Report.style.display = trueFalse;
	
}
catch(e)
{
}
}

function resetForm_fun()
{
	window.clearTimeout(mytimeout);
	location.replace(document.URL);
}

//Delete selected row
function deleteRow_fun()
{
	var selrowid="";
	gridObject=gridObj;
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
				 if(validateRecord(tableName,deleteValidateQuery))
				 {
		            deleteRow(gridObj);
				 }
				 else
				 {
					 showAlert("30^","","",1);
				 }
			 }
  	 }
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
	validFieldFlag=0;
	validFlag=0;
	try
	{
		var j=0;
		formsObj=document.forms[0];
		for(;j<formsObj.length;j++)
		{
			if(formsObj[j].id=='entrystatus')
			{
				j=j+2;
				break;
			}
		}
		for(;j<formsObj.length;j++)
		{
			if(!formsObj[j].disabled  || !formsObj[j].readOnly)
				break;
		}
//		alert(key + "----"+firstObj);
		if (trim(key)=="" && firstObj=="Return")
		{
			  returnToMenu();
		}
		else
		{
			formsObj[j].select();
			formsObj[j].focus();
		}
	}
	catch(e)
	{
		try
		{
			goToFirstRow(gridObj);
		}
		catch(e)
		{
			try{
				document.getElementById('Reset').focus();
			   }
			catch(e)
			{
				document.getElementById('Return').focus();
			}
			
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

function MIM_Balances(fn_matlcode,fn_orgid,fn_asondate,fn_balanceof_str,fn_excludemrp,fn_altmatlflag)
{
	baseurl=document.URL;
	baseurl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";
	res = null;
	url=baseurl+"jsplib//MIM_Balances.jsp"+"?fn_matlcode="+fn_matlcode+"&fn_orgid="+fn_orgid+"&fn_asondate="+fn_asondate+"&fn_balanceof_str="+fn_balanceof_str+"&fn_excludemrp="+fn_excludemrp+"&fn_altmatlflag="+fn_altmatlflag;
	if (window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = processReqChange_bal;
		req.open("GET", url, false);
		req.send(null);
	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange = processReqChange_bal;
			req.open("GET", url, false);
			req.send(null);
		}
	}  
}


function processReqChange_bal()
{
	// only if req shows "complete"
	if (req.readyState == 4)
	{
		// only if "OK"
		
		if (req.status == 200)
		{
			var res = req.responseText;
			execute_qry_flg = 0;
			if(res.indexOf("Exception")==-1)
			{
				execute_qry_flg = 1;
			}
			executeBal(res);
		}
	}
}
function Pending_PO(fn_matlcode,fn_orgid,fn_asondate,fn_balanceof_str,fn_excludemrp,fn_altmatlflag,fn_vendorcode,fn_poyear,fn_pono)
{
	baseurl=document.URL;
	baseurl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";
	res = null;
	url=baseurl+"jsplib//Pending_PO.jsp"+"?fn_matlcode="+fn_matlcode+"&fn_orgid="+fn_orgid+"&fn_asondate="+fn_asondate+"&fn_balanceof_str="+fn_balanceof_str+"&fn_excludemrp="+fn_excludemrp+"&fn_altmatlflag="+fn_altmatlflag+"&fn_vendorcode="+fn_vendorcode+"&fn_poyear="+fn_poyear+"&fn_pono="+fn_pono;
	if (window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = processReqChange_pendingPO;
		req.open("GET", url, false);
		req.send(null);
	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange = processReqChange_pendingPO;
			req.open("GET", url, false);
			req.send(null);
		}
	}  
}

function processReqChange_pendingPO()
{
	// only if req shows "complete"
	if (req.readyState == 4)
	{
		// only if "OK"
		if (req.status == 200)
		{
			var res = req.responseText;
			execute_qry_flg = 0;
			if(res.indexOf("Exception")==-1)
			{
				execute_qry_flg = 1;
			}
			executePendPO(res);
		}
	}
}

function MrqDemand_Process(plnStyle,netChng,yr,no,plntId,planGrp,freq)
{
	url=baseurl+"jsplib//mrqdemand_process.jsp"+"?plnStyle="+plnStyle+"&netChng="+netChng+"&rnYear="+yr+"&rnNo="+no+"&plntId="+plntId+"&planGrp="+planGrp+"&freq="+freq;
//	alert(url);
	res = null;

	if (window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = MrqDemandProcessReqChange;
		req.open("GET", url, false);
		req.send(null);
	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange = MrqDemandProcessReqChange;
			req.open("GET", url, false);
			req.send(null);
		}
	}  
}

function MrqDemandProcessReqChange()
{
	
	// only if req shows "complete"
	//alert(req.readyState);
	if (req.readyState == 4)
	{
//	alert(req.status);
		// only if "OK"
		if (req.status == 200)
		{
	//alert("in MrqDemandProcessReqChange");

			var res = req.responseText;
			MrqDmndProcess(res);
		}
	}
}

function createGroupString(gridObj,colIndex)
{
	var groupString="";
	for(var rowCnt=0;rowCnt<gridObj.getRowsNum();rowCnt++)
	{
		var rowId =gridObj.getRowId(rowCnt);
		if (groupString=="")
		{
			groupString=gridObj.cells(rowId,colIndex).getValue();
		}
		else
		{
			groupString=groupString+"','"+gridObj.cells(rowId,colIndex).getValue();
		}
	}
	if (groupString=="")
	{
		groupString='NULL';
	}
	return groupString;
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

function stoperror()
{
	return true;
}

function MaterialMovements_fun()
{
		var matlMovement_array = new Object();
		matlMovement_array.matlcode = matlcode;
		
		var matlMovementFile = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
		matlMovementFile = matlMovementFile+"/MIM/jspservlet/mtrlmove_instore_mim_frm.jsp";
		var retval = window.showModalDialog(matlMovementFile,matlMovement_array,"dialogHeight: 29; dialogWidth: 61; edge: Sunken; center: Yes; resizable: No; status: No; scroll:No;");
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
      	var parameterString="";
		
		parameterString="?formObjectName="+document.forms[0].name+"&rptType="+rpt_type;
		var elementCnt=0;
		var jspElements=document.getElementById(document.forms[0].id);
		for(elementCnt=0;elementCnt<jspElements.length;elementCnt++)
		{	
			try
			{
				var fieldName=jspElements[elementCnt].id;
				strVal=document.getElementById(fieldName).value;
				if(fieldName=="stu_progress" || fieldName=="stu_behaviour" || fieldName=="stu_remark")
				{
				parameterString=parameterString+"&"+fieldName+"="+encodeURIComponent(strVal);
				}
				else
				{
					parameterString=parameterString+"&"+fieldName+"="+strVal;
				}
			}catch(e){}
			/*var fieldName=jspElements[elementCnt].id;
			try
			{
				parameterString=parameterString+"&"+fieldName+"="+document.getElementById(fieldName).value;
			}catch(e){}*/
		}
		runReportFile=runReportFile+parameterString;
		
		callAjax(runReportFile);
		
//		var retval = window.showModalDialog(runReportFile+parameterString,runReport_array,"dialogHeight: 29; dialogWidth: 61; edge: Sunken; center: Yes; resizable: No; status: No; scroll:No;");
	}
	catch(e)
	{
	}
}

//window.onerror=stoperror;

function createIncludeJspBean(dictFile,xmlFile,LorGorT)
{
	//window.status="start function createIncludeJspBean";
	xmlObj=loadXmlFile(xmlFile);
	//alert("xmlDoc.documentElement-->"+=xmlDoc.documentElement);
	xmldictObj=loadXmlFile(dictFile);
	var jspFileNm="";
	lbl=0;
	grd=0;
	grdi=0;
	var al=0;
	iseq=0;
	j=0;
	for(var jspTagNo=0;jspTagNo<noOfTag(xmlObj);jspTagNo++)
	{
	        //window.status="in function createIncludeJspBean and jspTagNo="+jspTagNo;
		if(firstLevelTagName(xmlObj.jspTagNo)== "includeJsp")
		{
			jspFileNm=firstLevelNodeText(xmlObj,jspTagNo);
			break;
		}
	}
	jspFileNm = xmlFile+","+jspFileNm;
	jspFileXmlNms = jspFileNm.split(",");
	var dict_label="";

	if(LorGorT == "L")
	{
		lbli=0;
		for(var jspNo=0;jspNo<jspFileXmlNms.length;jspNo++)
		{
		        //window.status="in function createIncludeJspBean and jspNo="+jspNo;
			var fl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
			if (jspNo!=0)
			{
				fl=fl+"/"+jspFileXmlNms[jspNo];
			}
			else
			{
				fl=jspFileXmlNms[jspNo];
			}
			xmlObj=loadXmlFile(fl);

			for(var lblNo=0;lblNo<noOfTag(xmlObj);lblNo++,lbl++)
			{
			       // window.status="in function createIncludeJspBean and lblNo="+lblNo;
				if(firstLevelTagName(xmlObj,lblNo)== "labels")
				{
					for(lblk=0;lblk<noOfFirstLevelTag(xmlObj,lblNo);lblk++)
					{
					        //window.status="in function createIncludeJspBean and lblk="+lblk;
						var lblstr = ''+lbli;
						lbl_bean[lblstr] = secondLevelNodeText(xmlObj,lblNo,lblk,"id");
						lblstr = lblstr+'*'+lbli;
						var lbl_text = secondLevelNodeText(xmlObj,lblNo,lblk,"null");
						lbl_bean[lblstr] =lbl_text;
						lbli = (lbli*1)+1;
					}
					break;
				}
			}
		}
		set_hint();
		return lbl_bean;
	}

	if(LorGorT == "G")
	{
		for(var jspNo=0;jspNo<jspFileXmlNms.length;jspNo++)
		{
			//window.status="in function createIncludeJspBean and jspNo="+jspNo;
			var fl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
			if (jspNo!=0)
			{
				fl=fl+"/"+jspFileXmlNms[jspNo];
			}
			else
			{
				fl=jspFileXmlNms[jspNo];
			}
			xmlObj=loadXmlFile(fl);
			for(var grdNo=0;grdNo<noOfTag(xmlObj);grdNo++,grd++)
			{
				//window.status="in function createIncludeJspBean and grdNo="+grdNo;
				if(firstLevelTagName(xmlObj,grdNo)== "gridlabels")
				{
					var gstr = ''+grdi;
					var grid_id = firstLevelNodeText(xmlObj,grdNo,"id");
					grid_bean[gstr] = grid_id;
					gstr = gstr+'*'+grdi;
					grid_bean[gstr] = firstLevelNodeText(xmlObj,grdNo,"null");
					for(rd=0;rd<noOfTag(xmlObj);rd++)
					{
						if(firstLevelTagName(xmlObj,rd)== "gridcolumns")
						{
							if(firstLevelNodeText(xmlObj,rd,"id")==grid_id)
							{
								gstr = gstr+'*'+grdi;
								grid_bean[gstr] = firstLevelNodeText(xmlObj,rd,"null");
							}
						}
					}
					grdi = (grdi*1)+1;
				}
			}
		}
		return grid_bean;
	}
	if(LorGorT == "T")
	{
		var fl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
		fl = fl+"/config/alerts.xml"
		xmlaltObj=loadXmlFile(fl);
		var noOfTags=noOfTag(xmlaltObj)
		for(;al<noOfTags;al++)
		{
			//window.status="in function createIncludeJspBean and al="+al;
			var alt = firstLevelNodeText(xmlaltObj,al,"id");
			alt_bean[alt] = firstLevelNodeText(xmlaltObj,al,"null");
		}
		kseq=0;
		for(var jspNo=0;jspNo<jspFileXmlNms.length;jspNo++)
		{
			var fl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
			if (jspNo!=0)
			{
				fl=fl+"/"+jspFileXmlNms[jspNo];
			}
			else
			{
				fl=jspFileXmlNms[jspNo];
			}
			xmlObj=loadXmlFile(fl);
			for(var i=0;i<noOfTag(xmlObj);i++)
			{
				//window.status="in function createIncludeJspBean and i="+i;
			        tagName=firstLevelTagName(xmlObj,i);
				formPropertyArray[''+i]=tagName;
				formPropertyValueArray[''+i]=firstLevelNodeText(xmlObj,i,'null');
				if(tagName == "sequence")
				{	
					var seqstr = ''+iseq;
					seq_bean[seqstr] = firstLevelNodeText(xmlObj,i,'id');
					for(;kseq<noOfFirstLevelTag(xmlObj,i);kseq++)
					{
						//window.status="in function createIncludeJspBean and kseq="+kseq;
						if(secondLevelTagName(xmlObj,i,kseq)== "selqry")
						{
							seqstr = ''+iseq+'*'+iseq;
							seq_bean[seqstr] = secondLevelNodeText(xmlObj,i,kseq,'null');
						}
						else if(secondLevelTagName(xmlObj,i,kseq)== "updtqry")
						{
							seqstr = ''+iseq+'*'+iseq+'*'+iseq;
							seq_bean[seqstr] = secondLevelNodeText(xmlObj,i,kseq,'null');
						}
					}
					iseq = (iseq*1)+1;
				}
				if(tagName == "table")
				{
					bean[j] = firstLevelNodeText(xmlObj,i,'id');
					for(k=0;k<noOfFirstLevelTag(xmlObj,i);k++)
					{
						//window.status="in function createIncludeJspBean and k="+k;
						var tblProStr= ''+j+'*'+k;
						try
						{
						tablePropertyArray[tblProStr]=secondLevelTagName(xmlObj,i,k);
						tablePropertyValueArray[tblProStr]=secondLevelNodeText(xmlObj,i,k,'null');
						}catch(e){}
						if(secondLevelTagName(xmlObj,i,k)== "fields")
						{
							for(l=0,m=0;l<noOfSecondLevelTag(xmlObj,i,k);l++)
							{
								//window.status="in function createIncludeJspBean and l="+l;
								var colstr = ''+j+'*'+m;
								bean[colstr] = thirdLevelNodeText(xmlObj,i,k,l,"id");
								for(n=0,o=0;n<noOfThirdLevelTag(xmlObj,i,k,l);n++)
								{
									//window.status="in function createIncludeJspBean and n="+n;
									var propstr = ''+j+'*'+m+'*'+o;
									var propertyValueStr=forthLevelTagName(xmlObj,i,k,l,n);
                                	allFieldPropertyArray[propstr]=propertyValueStr;
									bean[propstr] = forthLevelNodeText(xmlObj,i,k,l,n,'null');
									xmlBean[propstr]=bean[propstr];
									o = (o*1)+1; 
								}
								m = (m*1)+1;
							}
						}
					}
					j = (j*1)+1;
				}

			}
		}
		return bean;
	}
}

function generateReport(reportCode,jspName,module)	
{
	alert(reportCode+"---"+jspName+"---"+module);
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
	alert("url --"+url);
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
	alert("in ajax "+req.readyState);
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
	var baseurl=document.URL;
	baseurl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";
	//var url=baseurl+"/AFI/jspservlet/Revjrposting.jsp?flag="+"IDB"+"&vchtype="+document.getElementById("actn_vchtype").value+"&idbflag="+idbflag+"&addremflag="+addremflag;
	var url=baseurl+"/jsplib/callAllProc.jsp?proc="+proc;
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
    window.status=i+" seconds remaining";
    if(i==0)
    {
      window.status="";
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


// create label bean
function createLabelBean()
{
 // window.status="start function createLabelBean";
  var tabNo=0;
  var fldNo=0;
  var lbl=0;
  while(bean[""+tabNo])
  {
	while(bean[""+tabNo+"*"+fldNo])
	{
	   //window.status="in function createLabelBean and fldNo="+fldNo;
	   var requiredValue="";
	   var lovnameValue="";
	   var tableName=bean[""+tabNo];
	   var fieldName=bean[""+tabNo+"*"+fldNo];
	   var proNo=getPropertyNo(tableName,fieldName,'required');
           var propstr=""+tabNo+"*"+fldNo+"*"+proNo;
           if(bean[propstr].toLowerCase()=='y')
	     {
        	requiredValue="*";
	     }
	   proNo=getPropertyNo(tableName,fieldName,'lovname');
           propstr=""+tabNo+"*"+fldNo+"*"+proNo;
           if(bean[propstr].toLowerCase().indexOf('lov')!=-1)
	     {
		lovnameValue="["+helpKeyOne+"]";
	     }

	   proNo=getPropertyNo(tableName,fieldName,'prompt');
       propstr=""+tabNo+"*"+fldNo+"*"+proNo;

	   if(localeName!="english")
	   {
		 var localePromptId=getPropertyValue(tableName,fieldName,'localePromptId');
	     var localePrompt=getDictLabels(localePromptId);
	     if(localePrompt!="")
	     {
	       bean[propstr]=localePrompt;	 
		 }		
	   }
       var beanValue=bean[propstr]+requiredValue+lovnameValue;
	   var lbl_id=getPropertyValue(tableName,fieldName,'prompt_id');
  	   lbl_bean[''+lbl+"*"+lbl]=beanValue;
	   var hintValue=getPropertyValue(tableName,fieldName,'hint');
  	   try
  	   {
  	      document.getElementById(lbl_id).innerHTML=beanValue;
  	   }
  	   catch(e){}
  	   try
  	   {
  	      document.getElementById(fieldName).title=hintValue;
  	   }
  	   catch(e){}
	   var enabledPropertyValue=getPropertyValue(tableName,fieldName,'enabled').toUpperCase();
	   var visiblePropertyValue=getPropertyValue(tableName,fieldName,'visible').toUpperCase();
       var tableType=getPropertyValue(tableName,'','type').toLowerCase();
       if(tableType=='master')
	   {
		   setInitialValue(tableName,fieldName);
		   setEnabled(tableName,fieldName,enabledPropertyValue);
		   setVisible(tableName,fieldName,lbl_id,visiblePropertyValue);
	   }
	   lbl++;
	   fldNo++;
	}
	tabNo++;
   }
   //window.status="end function createLabelBean";
   return lbl_bean;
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
   }catch(e){}	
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

function createGridBean()
{
  //window.status="start function createGridBean";
  var tabNo=0;
  while(bean[""+tabNo])
  {
    var tableName=bean[""+tabNo];
    var propertyValue=getPropertyValue(tableName,"","type").toLowerCase();
    if(propertyValue=='detail')
    {
  	var fldNo=0;
  	var gridNo=getGridNo(tableName);
  	var columnNameStr="";
  	var columnHeaderStr="";
  	grid_bean[gridNo]=tableName;
	while(bean[""+tabNo+"*"+fldNo])
	{
          // window.status="in function createGridBean and fldNo="+fldNo;
	   var requiredValue="";
	   var lovnameValue="";
	   var tableName=bean[""+tabNo];
	   var fieldName=bean[""+tabNo+"*"+fldNo];
	   var proNo=getPropertyNo(tableName,fieldName,'required');
           var propstr=""+tabNo+"*"+fldNo+"*"+proNo;
           if(bean[propstr].toLowerCase()=='y')
	     {
        	requiredValue="*";
	     }
	   proNo=getPropertyNo(tableName,fieldName,'lovname');
           propstr=""+tabNo+"*"+fldNo+"*"+proNo;
           if(bean[propstr].toLowerCase().indexOf('lov')!=-1)
	       {
		     lovnameValue='['+helpKeyOne+']';
	       }
	   proNo=getPropertyNo(tableName,fieldName,'prompt');
           propstr=""+tabNo+"*"+fldNo+"*"+proNo;
	   if(localeName!="english")
	   {
	     var localePromptId=getPropertyValue(tableName,fieldName,'localePromptId');
	     var localePrompt=getDictLabels(localePromptId);
	     if(localePrompt!="")
	     {
	       bean[propstr]=localePrompt;
	     }
	   }	   
	   var beanValue=bean[propstr]+requiredValue+lovnameValue;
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
	   fldNo++;
	   
	}
	grid_bean[gridNo+"*"+gridNo]=columnHeaderStr; // assign column header
	grid_bean[gridNo+"*"+gridNo+"*"+gridNo]=columnNameStr; // assign column names
     }
     tabNo++;
   }
   //window.status="end function createGridBean";
   return grid_bean;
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
		var rowId=gridObj.getRowId(rowNumber);
     	fieldValue=gridObj.cells(rowId,colNo).getValue(); 
  }
  fieldValue=trim(fieldValue);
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
		  var proValue=getPropertyValue(tableName,'', 'type').toLowerCase() ;
		  if(proValue=='detail')
		  {
			  if(propertyName=="column_type")
			  {
				  setColumnType(tableName,fieldName,propertyValue)
			  }
			  else if(propertyName=="display_width")
			  {
				  setColumnWidth(tableName,fieldName,propertyValue);
			  }
			  else if(propertyName=="prompt")
			  {
				  setColumnHeader(tableName,fieldName,propertyValue)
			  }
		  }
		  else if(proValue=='master')
		  {
             if(propertyName=="prompt")
		     {
				  setLabel(tableName,fieldName,propertyValue);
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
       if(rowNumber)
       {
                var xmlDoc = new ActiveXObject("Microsoft.XMLDOM"); 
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
		try
		{
         fieldName=fieldName.toUpperCase();
		 //alert(fieldName);
		 
         dataBaseValue=document.getElementById("hid_"+fieldName).value;
		 //alert(dataBaseValue);
		}
		catch(e)
		{			
		}
      }
   }
   //window.status="end function getDatabaseValue";
   return dataBaseValue;
}

function addRowInGrid(tableName)
{
  //window.status="start function addRowInGrid";
  
  var gridNo=getGridNo(tableName);
  var gridObj=gridObjectArray[gridNo];
  var foreignKeyFields="";
  var tableNo="";
  if(Number(gridNo)>0)
  {
     foreignKeyFields=getPropertyValue(tableName,"","foreign_key_fields").toLowerCase();
     tableNo=getTableNo(tableName)-1;
     var rowId=gridObjectArray[gridNo-1].getSelectedId();
     if((rowId=="" || rowId==null || rowId=='null') && foreignKeyFields.indexOf(bean[tableNo])!=-1)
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
		if(valueStr=="" && columnType=='ed' && displayWidth!=0 && requiredValue=="y")//&& lastCellVal.indexOf("-1")!=-1)
		 {
		    return true;
		 }
	  }
  }
  addOneRow(gridObj,"","I");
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

// call in jsp onLoad="doOnProgramLoad()"
function doOnProgramLoad()
{
	//window.onunload=function(){return true;} 

window.onunload=function(){return true;}
	try
	{
	 var localeNameValue=document.getElementById("localeNameStr").value;
	 localeName=localeNameValue;
	}catch(e){localeName="";}
	if(localeName=="")
	{
	  localeName="english";
	}
	changeInCss(localeName);

   //window.status="start function doOnProgramLoad";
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
    var formName=document.forms[0].name;
    showTreeOnSave=0;
    gridButtonVisible(false);
    var baseurl=document.URL;
    var path=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";
    moduleName=baseurl.substring(path.length-1);
    moduleName=moduleName.substring(0,moduleName.indexOf("/"));
    var xmlFile = "../../config/"+moduleName+"/"+formName+".xml";
	if(moduleName=='jsplib')
	{
		moduleName="";
		xmlFile = "../config/"+formName+".xml";
	}
    gridObjectArray[0]="";
    gridObjectArray[1]="";
    gridObjectArray[2]="";
    gridObjectArray[3]="";
    gridObjectArray[4]="";
    gridObjectArray[5]="";
    var tableNo=0;
    var gridNo="";
    var formBean =createFormBean("",xmlFile,"T");
    var labelBean="";
	var createLabelBeanValue="";
	createLabelBeanValue=getFormPropertyValue("createLabelBean");
	if(createLabelBeanValue==null)
	{
		createLabelBeanValue='y';
	}
	if(createLabelBeanValue=='y')
	{
	   labelBean=createLabelBean();
	}
    var formTitile=getFormPropertyValue("title");
	if(moduleName!="")
	{
    	var setTitleReturn=setFormTitle(formTitile);
		if(setTitleReturn==0)
		{
			return ;
		}
	}
    frameworkVersion=getFormPropertyValue("framework_version");
    var gridBean="";
    currentObject=document.getElementById(formBean["0*0"]);
    fieldObject=document.getElementById(formBean["0*0"]);
    exeQryFlag=0;
    while(bean[tableNo])
    {
      var tableName=bean[""+tableNo];
      var propertyValue=getPropertyValue(tableName,"","type").toLowerCase();
      propertyValue=propertyValue.toLowerCase();
      if(propertyValue=='master')
      {
        copyFromValueHeader(bean[tableNo]);
        var fieldNo=0;
	while(bean[tableNo+"*"+fieldNo])
	{
	  var itemName=bean[""+tableNo+"*"+fieldNo];          
	  var selectQry=getPropertyValue(tableName,itemName,'populateQuery');
	  var itemType="";
	  try
	  {
	    itemType=document.getElementById(itemName).type.toLowerCase();
	  }catch(e){}
	  if(selectQry!="" && selectQry.toLowerCase().indexOf(' where ')==-1 && (itemType=='select-multiple' || itemType=='select-one'))
	  {
	    setPopulateValues(tableName,itemName);
	  }
	  var divObjectName=getPropertyValue(tableName,itemName,'divObject');
	  if(divObjectName!="")
	  {
	     comboInit(tableName,divObjectName,itemName);
	  }
	  fieldNo++;
	 }
   }
  else if(propertyValue=='detail')
  {
        if(gridBean=="")
        {
          gridBean=createGridBean();
        }
        gridNo=getGridNo(tableName);
	gridObjectArray[gridNo] = new dhtmlXGridObject(tableName);
	gridObjectArray[gridNo].setImagePath("../../images/");
	gridObjectArray[gridNo].setHeader(gridBean[gridNo+"*"+gridNo]);
	//alert(gridBean[gridNo+"*"+gridNo]);
	var intWidth="";
	var intType="";
	var intAlign="";
	var intCombo ="";
	var intAlignVal="";
	var intSorting="";
	var fieldNo=0;
	var c="";
	while(bean[tableNo+"*"+fieldNo])
	{
	    var fieldName=bean[""+tableNo+"*"+fieldNo];
	    var dataType=","+getPropertyValue(tableName,fieldName,'datatype').toLowerCase()+",";
		var dataTypeStr=',varchar,char,varchar2,date,';
		var dataTypeInt=',int,number,real,float,';
	    var sortAllow=getPropertyValue(tableName,'','sortAllow').toLowerCase();
		var visiblePropertyValue=getPropertyValue(tableName,fieldName,'visible').toUpperCase();
		var displayWidthValue=getPropertyValue(tableName,fieldName,'display_width').toLowerCase();
		if(visiblePropertyValue=='N')
		{
			displayWidthValue=0;
		}
	    intWidth=intWidth+displayWidthValue+",";
		var enabledPropertyValue=getPropertyValue(tableName,fieldName,'enabled').toUpperCase();
		var columnTypeValue=getPropertyValue(tableName,fieldName,'column_type').toLowerCase();
		if(enabledPropertyValue=='N')
		{
			columnTypeValue='ro';
		}
	    intType=intType+columnTypeValue+",";
	    intAlignVal=getPropertyValue(tableName,fieldName,'justify').toLowerCase();
		if(dataTypeStr.indexOf(dataType)!=-1)
		{
			intSorting=intSorting+"str,";
		}
		else if(dataTypeInt.indexOf(dataType)!=-1)
		{
			intSorting=intSorting+"int,"
		}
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
	    var coType=getPropertyValue(tableName,fieldName,'column_type').toLowerCase();
	    if(coType.indexOf('co')!=-1)
	    {
	      intCombo=getPropertyValue(tableName,fieldName,'combo_value_prompts');
	      var selectQry=getPropertyValue(tableName,fieldName,'populateQuery');
	      //value1~prompt1#value2~prompt2#
	      if(intCombo!=null && selectQry =="")
	      {
	        var combobox=gridObjectArray[gridNo].getCombo(fieldNo); 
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
	        var combobox=gridObjectArray[gridNo].getCombo(fieldNo); 
		    setPopulateInCombo(tableName,fieldName,combobox);
	      }
	    }
	    fieldNo++;
	}
	intWidth=intWidth.substring(0,intWidth.length-1);
	intType=intType.substring(0,intType.length-1);
	intAlign=intAlign.substring(0,intAlign.length-1);
	
	//alert(intSorting);
	if(sortAllow=="" || sortAllow=='y')
	{
	   intSorting=intSorting.substring(0,intSorting.length-1);
	   gridObjectArray[gridNo].setColSorting(intSorting);
	}
	gridObjectArray[gridNo].setInitWidths(intWidth);
	gridObjectArray[gridNo].setColTypes(intType);
	gridObjectArray[gridNo].setColAlign(intAlign);
	gridObjectArray[gridNo].setOnRowSelectHandler(doOnRowSelected);
	gridObjectArray[gridNo].setOnEditCellHandler(doOnCellEdit);
	//gridObjectArray[gridNo].enableCollSpan(true);
	//gridObjectArray[gridNo].setOnEnterPressedHandler(doOnEnter);
	//gridObjectArray[gridNo].setOnCheckHandler(doOnCheck);
	//gridObjectArray[gridNo].setOnBeforeRowDeletedHandler(doBeforeRowDeleted);
	gridObjectArray[gridNo].init();
	gridObj=gridObjectArray[gridNo];
     k4Time=new Date();
     k4Time=k4Time.getTime();

	if(gridNo==0)
	{
	       gridButtonVisible(true);
	       try
	       {
      	         document.forms[0].Show_Tree.style.display = "none";                
      	         document.forms[0].Run_Report.style.display = "none";
				 document.forms[0].Material_Movements.style.display = "none";
      	         document.forms[0].Insert_Before.style.display = "none";
      	       }
      	       catch(e){}
               if(tableNo==0)
	           {
		        tableExecuteQuery();
		        window.setTimeout("Click()", 1000);
		        /*
				if(gridObjectArray[gridNo].getRowsNum()==0)
		        {
  		         addOneRow(gridObjectArray[gridNo],"");
		         copyFromValueAtAddRow(gridObjectArray[gridNo]);
		        }
				*/
	        }
	 }
      }
      tableNo++;
    }
    var treeValue=getFormPropertyValue("tree");
	if(treeValue!=null)
	{
		var treeStrArray=treeValue.split("#");
		for(var treeCnt=0;treeCnt<treeStrArray.length;treeCnt++)
		{
		  var treeArray=treeStrArray[treeCnt].split("~");
		  treeObjectArray[treeCnt]=new dhtmlXTreeObject(treeArray[0],"100%","100%",0);
	      treeObjectArray[treeCnt].setImagePath("../../images/");
		}
	}
    create_hidden_fields(xmlFile);
   extraOnProgramLoad();
    setSequence("L");
    currentObject=document.getElementById(bean["0*0"]);
    fieldObject=document.getElementById(bean["0*0"]);
    try
    {
      fieldObject.focus();
    }
    catch(e){}

    //window.status="end function doOnProgramLoad";

}

// frm = L for form load (select only)
// frm = S for save (select and update)
function setSequence(frm)
{
   // window.status="start function setSequence";
    var seqNo=0;
    var selectUpdate="";
    var queryString="";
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
        updateQueryString=updateQueryString.replace("%"+fieldName,"'"+itemValue+"'");
      }
      
      updateQueryString=updateQueryString.replace("+","@");
	  getResultData="";
      if (frm=='L')
      {
         newExecuteQuery("sequence","sequence","jsplib//exeLoadData.jsp",'n',moduleName,"master",selectQueryString);
         newResultData=getResultData;
      }
      else if (exeQryFlag==0)
      {
         newExecuteQuery("sequence","sequence","jsplib//exeLoadData.jsp",'n',moduleName,"master",selectQueryString);
         newResultData=getResultData;
         newExecuteQuery("sequence","sequence","jsplib//exeLoadData.jsp",'n',moduleName,"master",updateQueryString);
      }
      if (frm=='S')
      {
	 	generate_sequence(seq_bean[seqNo],"~"+newResultData);
      }
      if(newResultData!="")
      {
        newResultData=newResultData.split("~");
        var primaryKeyFields=getPropertyValue(bean[0],"","primary_key_fields");
		//alert(primaryKeyFields);
        primaryKeyFields=primaryKeyFields.split(",");
        for(var no=0;no<primaryKeyFields.length;no++)
        {
             //window.status="in function setSequence and no="+no;
             var tableName=bean[0];
             var fieldName=getFieldName(tableName,primaryKeyFields[no]);
             document.getElementById(fieldName).value=newResultData[no];
             var propertyValue=setPropertyValue(tableName,fieldName,"highest_value",newResultData[no]);
        }
      }
      /*var tableNo=0;
      if (frm=='S')
      {
	      while(bean[tableNo])
	      {
    		window.status="in function setSequence and tableNo="+tableNo;
		var typeValue=getPropertyValue(bean[tableNo],"","type").toLowerCase();
		var gridNo=getGridNo(bean[tableNo]);
		if (typeValue=="detail" && gridObjectArray[gridNo].getRowsNum()>0)
		{
		    copyFromValueAtSave(gridObjectArray[gridNo]);
		}
		tableNo++;
	      }
      }*/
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
	}
	catch(e)
	{
	}
}

// call in jsp onFocus="doOnFieldFocus(this)"
function doOnFieldFocus(currentObject)
{
//window.status="start doOnFieldFocus "+currentObject.id;

//alert(currentObject.id+"      "+fieldObject.id+"     "+validFlag);
 var itmtype="";
  try{
	  itmtype=document.getElementById(fieldObjectId).type;
 // alert(document.getElementById(fieldObjectId).type);
  }catch(e){}
 if((currentObject.id=="Return" || currentObject.id=="Reset" || currentObject.id=="link")&&(itmtype!="button"))
 {
  
     validFieldFlag=0;
	 validFlag=0;
	 fieldObjectId=currentObject.id;
	 if(currentObject.id=="Return")
	 {		 
		 returnToMenu();
	 }
	 else if(currentObject.id=="Reset" || currentObject.id=="link") 
 	{
		
 		resetForm_fun();
		
	}
	 return;	 
 }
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
	  }
	}
catch(e)
{}
//   var tableName=getTableName(fieldObject.id);
//   var propertyValue=getPropertyValue(tableName,fieldObject.id,"case_restriction").toLowerCase();
if(currentObject.type!="button")
	   {
	      currentObject.style.background="#FFFFCC";
	   }
if(currentObject.type=="button")
	   {
	      currentObject.style.background="#F9E6EE";
	   }
  //extraOnFieldFocus(currentObject);
//window.status="end doOnFieldFocus "+currentObject.id;
}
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
	      currentObject.style.background="#DDE3E9";
	   }
	}
	catch(e)
	{
	}
}
// call in jsp onBlur="doOnFieldBlur(this)"
function doOnFieldBlur(currentObject)
{
//window.status="start doOnFieldBlur "+currentObject.id+"==="+validFieldFlag;
		//alert(currentObject.id+"      "+fieldObjectId+"     "+validFlag+"==="+currentObject.type);
       
	   if(showCal==1 && validFieldFlag==1)
	   {
		   showCal=0;
		  try
		  {
		   hideCalendarControl();
		  }catch(e){}
		   currentObject.focus();
		   return true;
	   }
	   
	   if(currentObject.type.toLowerCase()=='select-multiple')
	   {
    	  //  alert("select-multiple");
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
	validFlag = 0;
	fieldObject = currentObject;
	var fieldName=currentObject.id;
      var valid=validate(fieldName,currentObject.value);
//    window.status="doOnFieldBlur =="+fieldName +"==="+valid;

	if(!valid)
	{
		return false;
	}
	else if(valid )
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
/*			else
			{
				   setIfSelOptByValue(document.getElementById(fieldName),document.getElementById(fieldName).value);
			}*/
	   }
	     if(currentObject.type!="button")
	   {
	      currentObject.style.background="#FFFFFF";
	   }
		if(currentObject.type=="button")
	   {
	      currentObject.style.background="#DDE3E9";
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
	      var fldNm=getFieldName(tableName,primaryKeyFields[len-1]);	//----------22-4-2011 primaryKeyFields[len-1]
		 // alert("fldNm="+fldNm);
	      if(document.getElementById(fldNm).value!="" &&  fldNm==fieldName  && exeQryFlag==0 && mstExeQryFlag==0)
	      {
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
//	alert(lastFieldName+"=="+noOfTabels);
	try
	{
		//alert(lastFieldName+"==="+fieldName);
		if(lastFieldName==fieldName && noOfTabels<=1)
		{
			document.getElementById("Save").focus();
		}
	}
	catch(e){}
	return true;
	
//window.status="end doOnFieldBlur "+currentObject.id+"=validFieldFlag="+validFieldFlag+"validFlag="+validFlag+"="+key;
}

// if blank value given to first column of last row then delete row
function doOnPreValidation(gridObj,rowno,colno,colnm,colval)
{
  var edCnt=0;
  gridObj=gridObj;
   var colCnt=gridObj.getColumnCount()-1;
   var tableName=gridObj.getHeaderCol(colCnt);
   var primaryKeyFields=getPropertyValue(tableName,"",'primary_key_fields').toLowerCase();
   primaryKeyFields=primaryKeyFields.split(",");
   var len=primaryKeyFields.length;
   var columnName=getPropertyValue(tableName,colnm,'column_nm').toLowerCase();
//   alert(primaryKeyFields[0]+"=="+columnName.toLowerCase()+"=="+ colval);
   if(primaryKeyFields[len-1]==columnName.toLowerCase() && colval=="")
   {
     if(showAlert("3502^","","",2))
      {
 	    gridObj.deleteSelectedItem();
	    document.getElementById("Save").focus();
  	    return false;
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
   //window.status="start function doOnMyKeyListener";
   if(!gridObj)
   { 
     return false;
   }
   grd_cl_flg=1;
   var colTypeStr="";
//   alert(gridObj+"==="+ev+"===="+ev.id);
   var colCnt=gridObj.getColumnCount()-1;
   var colno=gridObj.getSelectedCellIndex();
   var rowId=gridObj.getSelectedId();
   var rowno=gridObj.getSelectedId();
   var rowIndex=gridObj.getRowIndex(rowId);
   var tableName=gridObj.getHeaderCol(colCnt);
   var lastDisplayCol=getLastDisplayCol(gridObj);
   var firstDisplayCol=getFirstDisplayCol(gridObj);
   var nextDisplayCol=getNextDisplayCol(gridObj,colno);
   var autoAddNewRow=getPropertyValue(tableName,'','autoAddNewRow').toLowerCase();
//   alert(colCnt-lastDisplayCol+" lastDisplayCol="+colCnt+"colCnt=="+colno+"==="+lastDisplayCol+"=firstDisplayCol="+firstDisplayCol+"=nextDisplayCol="+nextDisplayCol+"=colno="+colno+"=gridObj.getRowsNum()="+gridObj.getRowsNum());
   if (colno==(colCnt-lastDisplayCol))
   {
      if (rowIndex==gridObj.getRowsNum()-1  && autoAddNewRow!='n' )
      {
	      colTypeStr=resetColType(gridObj);
	      addOneRow(gridObj,"","I");
	      copyFromValueAtAddRow(gridObj);
	      //doOnRowSelected_V1(gridObj);
	      rowId=gridObj.getSelectedId();
	      rowIndex=gridObj.getRowIndex(rowId);
	      gridObj.selectCell(rowIndex,firstDisplayCol,false,true,true);
       }
     else if (autoAddNewRow!='n')
      {
	    colTypeStr=getColTypeStr(gridObj);
	    gridObj.setColTypes(colTypeStr);
	    gridObj.selectCell(rowIndex+1,firstDisplayCol,false,true,true);
      }
   }
   else
   {
	colTypeStr=getColTypeStr(gridObj);
	gridObj.setColTypes(colTypeStr);
	gridObj.selectCell(rowIndex,nextDisplayCol,false,true,true);
   }
   grd_cl_flg=0;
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
//	if(gridObj.getColType(colCnt).indexOf("ro")==-1 && Number(gridObj.getColWidth(colCnt))>0)
	if(Number(gridObj.getColWidth(colCnt))>0)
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
	if(Number(gridObj.getColWidth(firstDisplayCol))>0)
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
	if(Number(gridObj.getColWidth(nextDisplayCol))>0)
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
   var lastCellVal=gridObj.cells(rowId,lastColNo).getValue();
   while(bean[""+tableNo+"*"+fieldNo])
   {
	  // alert(primaryKeyFields""+tableName);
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

// doOnRowSelected_V1 function -> if current row is old record 
// then all primary key fields column type set "ro" and Delete_Row button set disable 
// if current row is new record
// then set column type to bean column type set "ro" and Delete_Row button set enable  
function doOnRowSelected_V1(gridObj)
{
   var lastColNo=gridObj.getColumnCount()-1;
   var rowId=gridObj.getSelectedId();
   var tableName=gridObj.getHeaderCol(lastColNo);
   var tableNo=getTableNo(tableName);
   var fieldNo=0;
   var colTypeStr=getColTypeStr(gridObj);
   var primaryKeyFields=","+getPropertyValue(tableName,"",'primary_key_fields').toLowerCase()+",";
   var deleteAllow=getPropertyValue(tableName,"",'deleteAllow').toLowerCase();
   var lastCellVal=gridObj.cells(rowId,lastColNo).getValue();
   //alert(lastColNo+"  "+rowId+"  "+tableName+"  "+tableNo+"  "+colTypeStr+"  "+primaryKeyFields+"  "+deleteAllow+"  "+lastCellVal);
   try
   {
	   if(Number(lastCellVal)==0 || deleteAllow=='y')
	   {
          document.getElementById("Delete_Row").style.display='';
//	      document.getElementById("Delete_Row").disabled=false;
	   }
	   else
	   {
//	      document.getElementById("Delete_Row").disabled=true;
          document.getElementById("Delete_Row").style.display='none';
	   }
   }catch(e){}
   gridObj.setColTypes(colTypeStr);
   hideShowRow(gridObj);
   return true;
}


// call exeucute for all table level executequery create & execute
function tableExecuteQuery()
{
 window.status="start function tableExecuteQuery";
 var tableNo=0;
 var fieldExecuteList="";
 while(bean[tableNo])
 {
   var tableName=bean[tableNo];
   var gridNo=getGridNo(tableName);
   var selectQry=getPropertyValue(tableName,"",'query');
   var primaryKeyFields=getPropertyValue(tableName,"",'primary_key_fields').toLowerCase(); 
   var foreignKeyFields=getPropertyValue(tableName,"",'foreign_key_fields').toLowerCase(); 
   var fieldList="";
   var whereCondition="";
   var fieldNo=0;
   var noOfPrimaryKeyFields=0;
   var noOfForeignKeyFields=0;
   var columnName="";
   var tableType=getPropertyValue(tableName,"",'type').toLowerCase();
   var databaseBlock=getPropertyValue(tableName,"",'database_block').toLowerCase();
   var fieldQueryMapList="";
   var fieldQueryFieldList="";
   if ((selectQry.toLowerCase()).indexOf('select')==-1)
   {
   	   selectQry='select ';
   	   var fieldName="";
	   while(bean[tableNo+"*"+fieldNo] && databaseBlock=='y')
	   { //alert();
	      tableType=getPropertyValue(tableName,"",'type');
	      window.status="in function tableExecuteQuery start of  create where condition";
	      fieldName=bean[tableNo+"*"+fieldNo];
 	      window.status="start function tableExecuteQuery";		 
	      var database=getPropertyValue(tableName,fieldName,'database').toLowerCase();
	      var fieldType=getPropertyValue(tableName,fieldName,'datatype').toLowerCase();
	      var fieldType=getPropertyValue(tableName,fieldName,'datatype').toLowerCase();
	      columnName=getPropertyValue(tableName,fieldName,'column_nm').toLowerCase();
	      var formatMaskValue=getPropertyValue(tableName,fieldName,'format_mask');
		  var mapFieldList=getPropertyValue(tableName,fieldName,'fieldquery_map');
		  var nonDataBaseFieldCount=0;
		  if(mapFieldList!="")
		  {
			 fieldQueryMapList=fieldQueryMapList+","+mapFieldList;
			 fieldQueryFieldList=fieldQueryFieldList+","+fieldName;
		  }
		  if (columnName=="" || frameworkVersion==0)
		  {
			 columnName=fieldName;
		  }
//		  alert(primaryKeyFields+"=="+database+"==="+columnName+"===="+fieldName);
	      if(database=='y')
	      {
			if (fieldType=='date')
			{
			  fieldList=fieldList+"to_char("+columnName+",'dd/mm/yyyy') " + fieldName+",";
			}
			else if(formatMaskValue!="")
			{
			  fieldList=fieldList+"to_char("+columnName+",'"+formatMaskValue+"')"+" "+fieldName+",";
			}
			else
			{
			  if(columnName!=fieldName)
			  {
			     fieldList=fieldList+columnName+" "+fieldName+",";
			  }
			  else
			  {
			     fieldList=fieldList+fieldName+",";
			  }
			}
			//alert(fieldList);
	      }
	      else if (tableName!=fieldName && tableType=="detail")
	      {
			 var valueOfField=" '' ";
			 var queryFlag=0;
			 var fieldQueryMapListArray=fieldQueryMapList.split(",");
			 var fieldQueryFieldListArray=fieldQueryFieldList.split(",");
			 var fieldQuery="";
			 var queryField="";
			 for(var fld=0;fld<fieldQueryMapListArray.length;fld++)
			 {
				 if(fieldName==fieldQueryMapListArray[fld])
				 {
					 fieldQuery=getPropertyValue(tableName,fieldQueryFieldListArray[fld],'fieldquery');
					 queryField=fieldQueryFieldListArray[fld];
					 break;
				 }
			 }
			 //alert(fieldQuery+"==="+fieldName+"=="+fieldQueryFieldListArray);
			 if(fieldQuery!="")
			 {
			   if(occurs(getPropertyValue(tableName,fieldQueryFieldList,'fieldquery_map'),",")==0)
				{
					  var fieldQueryArray=fieldQuery.split("%");
					  for(var fieldCount=1;fieldCount<fieldQueryArray.length;fieldCount++)
					  {
						  var fieldNameArray=fieldQueryArray[fieldCount].split(" ");
						  var fieldNameMap=fieldNameArray[0];
						  var fieldTableName=getTableName(fieldNameMap);
						  var fieldTableType=getPropertyValue(fieldTableName,'','type').toLowerCase();
						  //alert(fieldTableName+"==="+fieldTableType+"===="+fieldNameMap);
						  var isDataBaseField=getPropertyValue(fieldTableName,fieldNameMap,'database').toLowerCase();
						  //alert(fieldNameMap+"==="+isDataBaseField+"==="+fieldQuery);
						  if(isDataBaseField=='y')
						  {
							if(fieldTableType=='detail')
							{
							   fieldQuery=fieldQuery.replace("%"+fieldNameMap,fieldNameMap);
							}
						  }
						  else
						  {
							  nonDataBaseFieldCount++;
							  break;
						  }
					  }
				}
				  if(nonDataBaseFieldCount==0)
				  {
					  fieldExecuteList=fieldExecuteList+queryField+",";
					  valueOfField=" ( "+fieldQuery+" ) ";
				  }
				  else
				  {
					  valueOfField=" '' ";
				  }
			 }
		  	  fieldList=fieldList+valueOfField+fieldName+",";
	      }
	      if(primaryKeyFields.indexOf(columnName)!=-1 && tableType=='master')
	      {
			var fieldValue="";
			if(tableType=="master")
			{
			   fieldValue=document.getElementById(fieldName).value;
			}
			else if(tableType=="detail")
			{
				if(gridObjectArray[gridNo].getRowsNum()>0)
				{
				   var curRowId=gridObjectArray[gridNo].getSelectedId();
				   var curColNo=getColumnNo(gridObjectArray[gridNo],fieldName);
				   fieldValue=gridObjectArray[gridNo].cells(curRowId,curColNo).getValue(); 
				}
			}
			if (fieldType=='date' || fieldType =='d')
			{
			  fieldValue=" to_date('"+fieldValue+"','dd/mm/yyyy') ";
			}
			else if (fieldType.indexOf("char")!=-1)
			{
			  fieldValue=" '"+fieldValue+"' ";
			}
			if(noOfPrimaryKeyFields>0)
			 {
			   whereCondition=whereCondition+" and ";
			 }
			whereCondition=whereCondition+columnName+"="+fieldValue+" ";
			//alert("whereCondition=="+whereCondition);
			noOfPrimaryKeyFields++;
			  }
			  if(foreignKeyFields.indexOf(columnName)!=-1 && tableType=='detail')
			  {
			var foreignKeyFieldsList=foreignKeyFields.split(",");
	//		whereCondition="";
			var fieldValue="";
			for(var i=0;i<foreignKeyFieldsList.length;i++)
			{
			  if(foreignKeyFieldsList[i].indexOf(columnName)!=-1)
			  {
				var foreignKeyVal=foreignKeyFieldsList[i].split('=');
				var firstTableNameFieldName=foreignKeyVal[0].split(".");
				var secondTableNameFieldName=foreignKeyVal[1].split(".");
				var fieldValue="";
				if(firstTableNameFieldName[0]!=tableName)
				{
				  tableType=getPropertyValue(firstTableNameFieldName[0],"","type");
				  fieldName=getFieldName(firstTableNameFieldName[0],firstTableNameFieldName[1]);
				  foreignKeyFields=foreignKeyFields.replace(foreignKeyFieldsList[i],"");
				  fieldType=getPropertyValue(firstTableNameFieldName[0],fieldName,'datatype').toLowerCase();
				}
				else if(secondTableNameFieldName[0]!=tableName)
				{
				  tableType=getPropertyValue(secondTableNameFieldName[0],"","type");
				  fieldName=getFieldName(secondTableNameFieldName[0],secondTableNameFieldName[1]);
				  foreignKeyFields=foreignKeyFields.replace(foreignKeyFieldsList[i],"");
				  fieldType=getPropertyValue(secondTableNameFieldName[0],fieldName,'datatype').toLowerCase();
				}
				if(tableType=="master")
				{
					//alert(fieldName);
				   fieldValue=document.getElementById(fieldName).value;
					if (fieldType=='date' || fieldType =='d')
					{
					  fieldValue=" to_date('"+fieldValue+"','dd/mm/yyyy') ";
					  columnName=" to_date(to_char("+columnName+",'dd/mm/yyyy'),'dd/mm/yyyy') ";
					}
					else if (fieldType.indexOf("char")!=-1)
					{
					  fieldValue=" '"+fieldValue+"' ";
					}
					if(noOfForeignKeyFields>0)
					{
					   whereCondition=whereCondition+" and ";
					}
					whereCondition=whereCondition+columnName+"="+fieldValue+" ";
				}
				/*else if(tableType=="detail")
				{
					   if(gridObjectArray[gridNo].getRowsNum()>0)
					   {
					  var curRowId=gridObjectArray[gridNo].getSelectedId();
					  var curColNo=getColumnNo(gridObjectArray[gridNo],fieldName);
					  fieldValue=gridObjectArray[gridNo].cells(curRowId,curColNo).getValue(); 
				   }
				}*/
				noOfForeignKeyFields++;
			 }
	       }
	     }
	     fieldNo++;
	     window.status="in function tableExecuteQuery end of create where condition";
	  }
	  if(whereCondition!="")
	  {
	    whereCondition=" where "+whereCondition;
	  }
	  fieldList=fieldList.substr(0,fieldList.length-1);
	  selectQry=selectQry+fieldList+" from "+ tableName + whereCondition+ " order by "+primaryKeyFields;
	  //alert(selectQry);
  }
  newExecuteQuery(tableName,"nill","jsplib/exeLoadData.jsp","n",moduleName,tableType,selectQry);
//alert("getResultData=="+getResultData);
  var fieldNames=primaryKeyFields.split(",");
  var requiredInTable=getPropertyValue(tableName,"",'required_in_table').toLowerCase();
  if(requiredInTable=="")
  {
    requiredInTable='n';
  }
  if(requiredInTable=='y' && getResultData=="" && tableType=='master')
  {
    validFlag=1;
    validFieldFlag=1;
	//alert("getResultData=="+getResultData);
    var fieldLable=getPropertyValue(tableName,fieldName,'prompt');
	showAlert(fieldLable,"3006^","",1);
    var nameOfField=getFieldName(tableName,fieldNames[fieldNames.length-1]);
    document.getElementById(nameOfField).readOnly=false;
    document.getElementById(nameOfField).focus();
    document.getElementById(nameOfField).select();
    currentObject=document.getElementById(nameOfField);
	document.getElementById(nameOfField).focus();
    return false;
   }
    
  tableNo++;
  try
	{
	  afterExecuteQuery(tableName);
	}catch(e){}  
 }
 
 tableNo=0;
 while(bean[tableNo])
 {
    var tableName=bean[tableNo];
//	allFieldExecuteQuery(tableName);
	var fieldNo=0;
    fieldExecuteList=","+fieldExecuteList+",";
    var tableType=getPropertyValue(tableName,"","type").toLowerCase();
	while(bean[tableNo+"*"+fieldNo])
    {
       var fieldName=bean[tableNo+"*"+fieldNo];
	   var fieldQuery=getPropertyValue(tableName,fieldName,'fieldquery');
	   if(fieldQuery.toLowerCase().indexOf('select')!=-1)
       {
		   if (tableType=="master")
		   {
			  fieldExecuteQuery(tableName,tableType,fieldName,fieldQuery);
		   }
		   else if (tableType=="detail" &&  fieldExecuteList.indexOf(","+fieldName+",")==-1)
		   {
			 //alert(fieldExecuteList+"==="+fieldName+"==="+fieldQuery);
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
	   }
	   fieldNo++;
	}
     tableNo++;
 }
 
 window.status="end of function tableExecuteQuery";
 return true;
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
       window.status="in function allFieldExecuteQuery start of  field level execute query table name ="+ bean[tableNo]+" and field name="+fieldName;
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
			  getFieldQueryMap=getFieldQueryMap+",";
			  getFieldQueryMap=getFieldQueryMap.split(',');
			 // alert(getFieldQueryMap);
			  var requiredDatabase=getPropertyValue(tableName,fieldName,'required_in_table').toLowerCase();
			  if (getResultData!="")
			  {
				  getResultData=getResultData.split("~");
				  
				  for(var i=0;i<getFieldQueryMap.length-1;i++)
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
					    //alert(getFieldQueryMap[i]+"----------"+fieldValue);
						document.getElementById(getFieldQueryMap[i]).value=fieldValue;
						//alert(document.getElementById(getFieldQueryMap[i]).value);
					 }
				  }
			  }
			  else if(requiredDatabase=='y')
			  {
				  validFlag=1;
				  validFieldFlag=1;
				  var fieldLable=getPropertyValue(tableName,fieldName,'prompt');
			      showAlert(fieldLable,"3006^","",1);
				  try
				  {
				  document.getElementById(fieldName).focus();
				  }catch(e){}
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
  var tableNo=0;
  while(bean[tableNo])
  {
   var tableNameInQuery=bean[tableNo];
   var tableTypeInQuery=getPropertyValue(tableNameInQuery,"",'type').toLowerCase();
   var fieldNo=0;
   while(bean[tableNo+"*"+fieldNo])
   {
      var fieldNameInQuery=bean[tableNo+"*"+fieldNo];
      var fieldType=trim(getPropertyValue(tableNameInQuery,fieldNameInQuery,'datatype').toLowerCase());
      var fieldValue='';
      if(queryString.toLowerCase().indexOf("%"+fieldNameInQuery.toLowerCase())!=-1)
      {
		if(tableTypeInQuery=='master')
		{
		 //alert("fieldNameInQuery=="+fieldNameInQuery);
		 fieldValue=document.getElementById(fieldNameInQuery).value;
		}
		else if (tableTypeInQuery=='detail')
		{
		// alert("tableNameInQuery="+tableNameInQuery);
		 gridNo=getGridNo(tableNameInQuery);
		 var curRowId=gridObjectArray[gridNo].getSelectedId();
		 var curColNo=getColumnNo(gridObjectArray[gridNo],fieldNameInQuery);
		 fieldValue=gridObjectArray[gridNo].cells(curRowId,curColNo).getValue();
		}
		if(fieldValue=="")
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
		while(queryString.toLowerCase().indexOf("%"+fieldNameInQuery.toLowerCase())!=-1)
		{
		  queryString=queryString.replace("%"+fieldNameInQuery,fieldValue);
		}
      }
      fieldNo++;
   }
   tableNo++;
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
       // window.status="start of function newExecuteQuery";
	queryString=mapValues(queryString);		
//alert(queryString);
   // window.status="start of function newExecuteQuery =="+queryString;
	if(lovflg != 't')
	{
		if((fldName == 'nill')&&(authfld == 0))
		{
			authfld = 1;
		}
	}
	baseurl=document.URL;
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
		
		if (module=="QUERY")
		{
			fname="../QUERY/"+module+"/"+queryCode;
		}
		else if (module=="REPORT")
		{
			fname="../REPORT/"+module+"/"+queryCode;
		}
		else if(module == null || module == '')
			fname=frm[0].id;
		else
			fname=module+"//"+frm[0].id;
			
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
	  queryString=queryString.replace("+","@");
	}
	//alert("lovflg="+lovflg);
	url=baseurl+jspName+"?fname="+fname+"&tbnm="+tbnm+"&fldnm="+fld+"&lovflg="+lovflg+"&bsurl="+baseurl+"&sessionid="+sessionid_val+"&tableType="+tableType+"&queryString="+encodeURIComponent(queryString);
	
  //alert("url=="+url);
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
	//window.status="end of function newExecuteQuery =="+queryString;
}

// call exeucute for all program
function commonExecute(res)
{

  //window.status="start of function commonExecute";
  var xmlNm = trim(res)+"#";
  xmlNm=xmlNm.split("#");
  getResultData=xmlNm[1];
  getResultRowData=res;
  if ((xmlNm[1].toUpperCase()).indexOf("EXCEPTION")!=-1) //&& requiredDatabase=='y')
  {
    getExp=xmlNm[1];
	valStr ="";
	getResultData="";
	getResultRowData="";
 

/*	validFlag=1;
	validFieldFlag=1;
	if (curE!="")
	{
	   try
	   {
	    document.getElementById(curE).focus();
	   }
	   catch(e){}
	}
	return false;*/
   }
   else
   {
     var tableNo=0;
     while(bean[tableNo])
     {
       var tableName=bean[tableNo];
       if(xmlNm[1].indexOf(tableName)!=-1)
       {
          var tableType=getPropertyValue(tableName,"","type");
          if(tableType=="detail")
          {
             var gridNo=getGridNo(tableName);
			 gridObj=gridObjectArray[gridNo];
             exeQryFlag=1;
             SetVal(document.forms[0],xmlNm[1],gridObjectArray[gridNo]);
          // showAlert("7004^"," Of "+tableName+" Fetched Data","",1);
		   showAlert("7004^","","",1);
             setFontGridCodeField(gridObjectArray[gridNo],'e');
             break;
          }
          else
          {
             exeQryFlag=1;
             SetVal(document.forms[0],xmlNm[1],null);
             break;
          }
       }
       tableNo++;
     }
   }
  // window.status="end of function commonExecute";
   return true;
}

function doOnSave()
{

   //window.status="start function doOnSave";
   var modifyAllow=modifyEntry();
   
   if (modifyAllow)
   {
	   var FormObj=document.forms[0];
	   var validFormFlag=0;
	   var noOfTable=0;
	   var noOfGrid=0;
	   var saveWith="";
	   nameOfObject="";
	   showTreeOnSave=1;
	   while(bean[''+noOfTable])
	   {
			  var noOfFld=0;
		var tableType=trim(getPropertyValue(bean[noOfTable],"","type").toLowerCase());
			  var tableName=bean[''+noOfTable];
			  if(tableType=="master")
			   {	
					   var primaryKeyFields = trim(getPropertyValue(bean[noOfTable],"","primary_key_fields").toLowerCase());
					   saveWith="";
			   while(bean[''+noOfTable+'*'+noOfFld])
			   {		
					//window.status="in function doOnSave and noOfFld="+noOfFld;
					var fieldObj=document.getElementById(bean[''+0+'*'+noOfFld]);
					//alert(fieldObj.id+"      "+fieldObj.value);
					if(fieldObj.type!='hidden')
					{
							//window.status="in function save_fun check validation of field ="+fieldObj.id;
						//alert(fieldObj.id);
						doOnFieldBlur(fieldObj);
						if(validFlag!=0)
						{
						   validFormFlag=1;
						   fieldObj.select();
						   fieldObj.focus();
						   break;
						}
					}
					if(primaryKeyFields.indexOf(fieldObj.id)!=-1)
					{
					   saveWith=saveWith+"-"+fieldObj.value;
					}
				noOfFld++;
			   }
		   }
		   else if (tableType=="detail")
		   {
				var gridNo=getGridNo(tableName);
				
				copyFromValueAtSave(gridObjectArray[gridNo]);
			var validGridFlag = total_grid_validate(gridObjectArray[noOfGrid],grid_bean[noOfGrid+"*"+noOfGrid+"*"+noOfGrid]);
			if(!validGridFlag)
			{
			   validFormFlag=1;
				   break;
			}
			noOfGrid++;
		   }
		noOfTable++;
	   }
	   if(validFormFlag==0)
	   {
		if(showAlert("1501^","","",2))
		{
				   setSequence("S");
				   noOfGrid=0;
				   while(gridObjectArray[noOfGrid])
				   {
					  // if(gridObjectArray[noOfGrid].getRowsNum()>0)
					   {
				  generate_grid_data(gridObjectArray[noOfGrid]);
			   }
			   noOfGrid++;
			   }
			   enableAll(FormObj);
		
			   if (saveSuccess()=='Y')
			   {
				 if(saveWith)
				 {
				   saveWith=" With "+saveWith;
				 }
		   try
			{
				var authBy=document.getElementById("dmm_authby").value;
			if (authChecking("S"))
			 {
				if(showAlert("1513^","","",2))
				{
				document.getElementById("dmm_authby").value=document.getElementById("entryby").value;
				document.getElementById("dmm_authdate").value=document.getElementById("entrydate").value;
				document.getElementById('dmm_entrystatus').value = 'A';
				}
			 }
			 else
			 {
				document.getElementById("dmm_authby").value='';
				document.getElementById("dmm_authdate").value='';
				document.getElementById('dmm_entrystatus').value = 'P';
			 }
			}catch(e){}
	
			showAlert("1511^",saveWith,"",1);
			var baseurl=document.URL;
			var projectName=baseurl.split("/");
			projectName=projectName[3];
			var projectNameLength=projectName.length;
			var path=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"//";
			var moduleName=baseurl.substring(path.length-1);
			moduleName=moduleName.substring(0,moduleName.indexOf("/"));
			var lovXmlPropertyValue=getFormPropertyValue("lovXml");
			if(lovXmlPropertyValue!="")
			{
			 creatLovXml(moduleName,FormObj.id+".xml");
			}
		   }

			  // window.status="end function save_fun ";
			   formurl=path+moduleName+"//jspservlet//"+FormObj.id+".jsp";
			 location.replace(FormObj.id+".jsp");
			 }
		else
		{
		  showTreeOnSave=0;
		  chkFlag=1;
		  return false;
		}
	  }
	}
      return true;
}

// before this function calling change Show_Tree button value 
// set with showTreeOnDiv(treeValueStr,treeQuery,divObj) 
function showTreeOnDiv(treeValueStr,treeQuery,divObj)
{
    executeQuery(treeValueStr,treeQuery,"nill","jsplib//loadData.jsp","t");
    if(getResultData!="")
	{
		baseurl=document.URL;
		divObj.setOnDblClickHandler(doOnRowSelect);
		var treeFile = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"/config/TREE/tree.xml";
		var filePath=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength)+"/config/tempxml/";
		treeFileName=filePath+getResultData;	
		divObj.deleteChildItems(divObj.rootId);	
		divObj.loadXML(treeFileName);
	}
}

function doOnRowSelect()
{
//		<tree>divid~treeQry~onitemcode~value of itemcode(abc,xyz) or null~mapvalues list(1,2) or null~validate string or null</tree>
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
//	exeQryFlag=1;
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
  xmlFileDoc.async="false"; 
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
   window.status = "in function readXML ";
//   alert(xmlFileDoc.documentElement.tagName);

	if (xmlFileDoc.documentElement.tagName == "") 
	{ 
        	window.status = "End of function readXML with status = "+xmlFileDoc.state;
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
	//if(window.ActiveXObject)
	//{
	  len=Obj.childNodes.length;
	//}
	/*else
	{
	  len=Obj.childNodes.length;
          //len=parseInt(len/2);
	}*/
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
	//if(window.ActiveXObject)
	//{
	  len=Obj.childNodes(firstIndex).childNodes.length;
	//}
	/*else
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
       }*/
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
//if(window.ActiveXObject)
//{
  nameOfTag=Obj.childNodes(firstIndex).tagName;
//}
/*else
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
}*/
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
 //if (window.ActiveXObject)
 //{
	if(attributeName.toLowerCase()=='null')
	{
	  textOfNode=Obj.childNodes(firstIndex).firstChild.text;
	}
	else
	{
	  textOfNode=Obj.childNodes(firstIndex).getAttribute(attributeName);
	}
 //}	
 /*else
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
 }*/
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
	//if(window.ActiveXObject)
	//{
	  len=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes.length;
	//}
	/*else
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
	}*/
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
	//if(window.ActiveXObject)
	//{
	  nameOfTag=Obj.childNodes(firstIndex).childNodes(secondIndex).tagName;
	//}
	/*else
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
	}*/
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
    //if(window.ActiveXObject)
    //{
	if(attributeName.toLowerCase()=='null')
	{
	  textOfNode=Obj.childNodes(firstIndex).childNodes(secondIndex).firstChild.text;
	}
	else
	{
	  textOfNode=Obj.childNodes(firstIndex).childNodes(secondIndex).getAttribute(attributeName);
        }
    //}
    /*else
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
    }*/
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
	//if(window.ActiveXObject)
	//{
	  len=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).childNodes.length;
	//}
	/*else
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
	}*/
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
	//if(window.ActiveXObject)
	//{
	  nameOfTag=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).tagName;
	//}
	/*else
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
	}*/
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
//if(window.ActiveXObject)
//{
	if(attributeName.toLowerCase()=='null')
	{
	  textOfNode=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).firstChild.text;
	}
	else
	{
	  textOfNode=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).getAttribute(attributeName);
	}
//}
/*else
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
}*/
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
	//if(window.ActiveXObject)
	//{
	  len=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).childNodes(forthIndex).childNodes.length;
	//}
	/*else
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
	}*/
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
	//if(window.ActiveXObject)
	//{
	  nameOfTag=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).childNodes(forthIndex).tagName;
	//}
	/*else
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
	}*/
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
	//if(window.ActiveXObject)
	//{
	     if(attributeName.toLowerCase()=='null')
	       {
		  textOfNode=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).childNodes(forthIndex).firstChild.text;
	       }
	    else
	      {
		  textOfNode=Obj.childNodes(firstIndex).childNodes(secondIndex).childNodes(thirdIndex).childNodes(forthIndex).getAttribute(attributeName);
	      }
	//}
	/*else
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
	}*/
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
	   changeInJsp();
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
				}
				catch(e){}
			}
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
	  var allTag=document.all.tags(tagNames[tagNameCnt]);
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
//	lovfile = lovfile+"/jsplib/helpRecord.jsp?colhead="+colhead+"&colwidth="+colwidth+"&selectLovQuery="+lovQry+"&lovFind="+lovfind;

	var retval = window.showModalDialog(lovfile,'',"dialogHeight:200px; dialogWidth:999px; dialogTop:10; dialogLeft:10; edge:Sunken; center:yes; resizable:yes; dialogStatus:yes; scroll:yes;");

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
//						grd_cl_flg = 1; 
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
	//window.status= "end of function callLovHelp";
}

// setIniIdValue function is used for create array of 'projectname.xml' file e.g. username~erp
function setIniIdValue()
{
	var rtstr="";
	var fl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	var xmlIniName=fl+"/config/"+projectName+".xml";
	xmlIniObj=loadXmlFile(xmlIniName);
	if(!xmlIniObj)
	{
	   xmlIniName=fl+"/config/ini.xml";
	   xmlIniObj=loadXmlFile(xmlIniName);
	}
	var noOfTags=noOfTag(xmlIniObj);
	var cnt=0;
	for(var idValueCnt=0;idValueCnt<noOfTags;idValueCnt++)
	{
		var nameOfTag=firstLevelTagName(xmlIniObj,idValueCnt);
		var textOfNode=firstLevelNodeText(xmlIniObj,idValueCnt,'null');
		if(nameOfTag!="")
		{
		  projectIni[cnt]=nameOfTag+"`"+textOfNode;
		  cnt++;
		}
	}
	return projectIni;
}

// getIniIdValue function is used for get given tagId value from 'projectname.xml' file array e.g. if tag is 'username' then return 'erp'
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

// setLocaleValues function is used for create array of 'locale.xml' file e.g. localeid~dictionary~name of dictionary
function setLocaleValues()
{
	var fl = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
	var localeFile=fl+"/config/"+"locale.xml";
	xmlLocaleObj=loadXmlFile(localeFile); 
	var noOfTags=noOfTag(xmlLocaleObj);
	var cnt=0;
	for(var tagCnt=0;tagCnt<noOfTags;tagCnt++)
	{
	        var tagId=firstLevelNodeText(xmlLocaleObj,tagCnt,"id");
		var noOfFirstLevelTags=noOfFirstLevelTag(xmlLocaleObj,tagCnt);
		for(var tagNameCnt=0;tagNameCnt<noOfFirstLevelTags;tagNameCnt++)
		{
		  var tagName=secondLevelTagName(xmlLocaleObj,tagCnt,tagNameCnt);
		  var tagText=secondLevelNodeText(xmlLocaleObj,tagCnt,tagNameCnt,'null');
		  localeArray[cnt]=tagId+"`"+tagName+"`"+tagText;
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
	//alert(dictLabelArray.length);
    var labelText="";
	for(var labelCnt=0;labelCnt<dictLabelArray.length;labelCnt++)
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
//		        if(titleId==document.forms[0].name)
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
		if(titleId.toUpperCase()==tagArray[0].toUpperCase())
		  {
			titleText=tagArray[1];
		  }
	}
        titleText=unicodeToString(titleText);
 	return titleText;
}
// get title of form 
function getMenuTitle(formId,engTitle)
{
	//alert(formId+","+engTitle);
	
	/*localeName=document.getElementByID("localeNameStr").value;
	alert(localeName);*/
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
	//  alert(fieldLabel+"==="+itemName+"==="+document.getElementById(itemName).type);
	  if(fieldLabel!="")
	  {
		  try
		  {
		  document.getElementById(itemName).innerHTML=fieldLabel;
		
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
	//alert(itemId.id+" "+textStr+" "+valueStr);
 if(valueStr!="")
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
 }
  return '';
 
}

function removeElementFromList(itemId,len)
{
  //if(window.ActiveXObject)
  //alert(itemId+"====="+len);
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
	var comboNo=getComboNo(itemName);
    comboObjectArray[comboNo] = new dhtmlXCombo(divObjectName, itemName,150);
	comboObjectArray[comboNo].attachEvent("onBlur", doOnComboBlur);
//	combo.attachEvent("onChange", onChangeFunc);
//	combo.attachEvent("onKeyPressed", onKeyPressedFunc);
//	combo.attachEvent("onSelectionChange", onSelectionChangeFunc);
	var selectQry=getPropertyValue(tableName,itemName,'populateQuery');
	if(selectQry!="" && selectQry.toLowerCase().indexOf(' where ')==-1)
	{
		setPopulateInCombo(tableName,itemName,comboObjectArray[comboNo]);
	}
}

// setPopulateInCombo function is used for set value from 'populateQuery' query
function setPopulateInCombo(tableName,itemName,divObject)
{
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

function setLabel(tableName,columnName,labelText)
{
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
					var deleteValidateQuery=getPropertyValue(tableName,"",'deleteValidateQuery');
					if(deleteValidateQuery!="")
					{
						if(validateRecord(tableName,deleteValidateQuery))
						{
							var deleteQuery='delete from '+tableName ;
							whereCondition=getWhereCondition(tableName);
							deleteQuery=deleteQuery+whereCondition;
							deleteQueryArray[deleteRowCnt]=mapValues(deleteQuery);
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
			 beforeDeleteEntry();
		 }
		 catch(e){}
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
		 location.replace(document.URL);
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
	//alert(bean[tableNo]);
	var databaseBlock=getPropertyValue(tableName,'','database_block').toLowerCase();
	if(databaseBlock=='y')
	{
		if(tableType=='detail')
		{
				gridObject=getGridObject(tableName);
				for(var rowCount=0;rowCount<gridObject.getRowsNum();rowCount++)
				{
					   var colNo = gridObject.getColumnCount()-1;
			           var lastCellVal=gridObject.cells(gridObject.getRowId(rowCount),colNo).getValue();
			 		   if(lastCellVal!=0)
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
						   //alert(fieldNo);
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
	//alert(tableNo);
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
}

function doOnAfterSave()
{
	try
	{
		var afterSave=doOnMyAfterSave();
	}
	catch(e){}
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
	//alert (url);
	if (window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = sessionprocess;	
		req.open("GET", url, true);
		req.send(null);
	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange =  sessionprocess;		
			req.open("GET", url, true);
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
//	newExecuteQuery("","","jsplib/exeLoadData.jsp","n","GEN","master","select SCH_VARVALUE  from  CONFIGURATIONS_PRM_GEN where SCH_VARCODE='REPORT_PATH'");
		//	var pathval=getResultData;
			var res = req.responseText;
			//alert(res);
			reportStatus="C";
			if(res.indexOf(".html")!=-1 || res.indexOf(".xls")!=-1)
			{
				//alert(res);
			   var fileName= trim(res)+"#";
			   fileName=fileName.split("#");
			   var baseurl=document.URL;
			   var path=baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
				if(res.indexOf(".html")!=-1)
				{
			      path=path+"//REPORT//TempHtml//"+fileName[1];
			      window.open(path);
				  //alert(path);
				}else
				{
					// path=path+"//REPORT//TempExcel//"+fileName[1];
					//window.location.href="FTP:"+path;
				  // window.open("ftp://"+path);		   
		var pathval="\\\\172.100.30.23\\E\\Apache\\webapps\\ROOT\\LONRECOVERY\\REPORT\\TempExcel\\"+fileName[1];
//var pathval='http:\\\\172.100.30.23:8085\\SCHOOL\\REPORT\\TempExcel\\'+fileName[1];
					
					//alert(pathval);
				   // window.location=pathval;
	 //window.location.replace(pathval);
		
		
		view=window.open("","view","fullscreen=0")
view.document.write("<html><head></head><body>")
view.document.write("<a href="+pathval+"><font size=+5 color=red>Download File</font> <BR>   "+fileName[1]+"</a>")
view.document.write("</body></html>")
view.window.resizeTo(400,300)
		

				}				
			}
		}
		else
		{
			alert("Problem In Retrieving Data.Please Check The Server Connection...");
		}
	}
}

