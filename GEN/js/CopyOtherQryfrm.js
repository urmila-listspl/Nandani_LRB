var valStr="";
var getResultData="";
var validFieldFlag=0;
var validFlag=0;
var valueStr="";
var fieldObj="";
var GridBean ="";						// grid ids & grid lables|fields	
var BeanArray ="";						// complete table, fields, properties
var LabelBean ="";				// form lable of the lablesfields
var FormObj="";
var oldorgid="";

function onLoadCopy()
{
	FormObj  = document.getElementById("module");	
//	alert("c1 f" +FormObj);
	XmlFile  = "../../config/GEN/CopyOtherQryfrm.xml";
//		alert(" c2 x "+XmlFile);
	dictFile = "../../config/english_DICT.xml";	
	BeanArray = createFormBean("",XmlFile,"T");
	GridBean = createFormBean("",XmlFile,"G");
	LabelBean = createFormBean(dictFile,XmlFile,"L");
//	alert("c3");
	valStr="";
	fieldObj="";
	getResultData="";
	validFieldFlag=0;
	validFlag=0;
	oldorgid="";
}

function callcurobj(curObj)
{
  	if((curObj.id)!=(fieldObj.id) && validFlag !=0)
     {
		validFieldFlag=1;
		fieldObj.focus();
	 }
	 else
	 {
		 validFieldFlag=0;
	 }
}
function validation(obj)
{
	fieldObj=obj;
	validFlag=0;
	var itemName="";
	var valid=validate(fieldObj.id,fieldObj.value);
	if (!valid)
	{
		validFlag=1;
		validFieldFlag=1;
		fieldObj.focus();
		return;
	}
	if(obj.id == "module" && obj.value !="")
	{
		var cal = document.getElementById("module").value;
		executeQuery(cal,BeanArray[0],"module","jsplib//loadData.jsp","n","GEN");
		if(getResultData != "")
		{
			document.getElementById("module_desc").value = getResultData;
		}
		
	}
	if(obj.id == "query_id" && obj.value !="")
	{
		// alert("kkkkkkk");
		var val = document.getElementById("query_id").value;
		//alert("sending "+ val +"  "+BeanArray[0]);
		executeQuery(val,BeanArray[0],"query_id","jsplib//loadData.jsp","n","GEN");
		//alert("Done " +getResultData);
		if(getResultData != "")
		{
			//alert("getResultData "+getResultData);
			document.getElementById("query_desc").value = getResultData;
			//document.getElementById("query_desc").focus();
			//document.getElementById("query_desc").disabled = true;
		}
		
	}
	
}

function execute(res)
{   
//alert("res "+res)
	var xmlNm = trim(res)+"#";
	xmlNm=xmlNm.split("#");
	getResultData=xmlNm[1];
	
	if ((xmlNm[1].toUpperCase()).indexOf("EXCEPTION")!=-1)
	{
		valStr ="";
		
		showAlert("3006^","","",1);
		getResultData="";
		validFlag=1;
		validFieldFlag=1;
		return (false);
	}
}

function myKeyListener(e,key)
{
 var valStr=""; 
	if(e == "query_id" && key== "F9")
	{
    	valStr=document.getElementById("module").value;
	}  //module
	//i//f(e == ""
	
	return valStr;
	
}

function displov22()
{
	//oldorgid=document.getElementById("taxp_orgid").value;
	valStr=document.getElementById("query_id").value+"~"+"Q~"+document.getElementById("module").value;
	var retobj = new Object();
	retobj.retstr = valStr;
	//alert("valStr  "+valStr+"String "+retobj.retstr);
	window.returnValue = retobj;
	window.close();
	
}
// JavaScript Document