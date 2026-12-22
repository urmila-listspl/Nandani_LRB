// JavaScript Document
var FormObj = "";
var XmlFile = "" ;
var dictFile  ="";
var baseurl="";
var exeQryFlag =0;
var xmlFileArray = new Array();
var GridBean = "";					// grid ids & grid lables|fields	
var BeanArray = "";						// complete table, fields, properties
var LabelBean = ""						// form lable of the lablesfields
var dt="";
var gridbox1;
var gridbox2;
var getResultData;
var getResult;
var module;
function doOnLoad()
{
	FormObj  = document.getElementById('calender_hdr_gen_frm');	
	XmlFile  = "../../config/GEN/calender_hdr_gen_frm.xml";
	dictFile = "../../config/english_DICT.xml";	
	BeanArray = createFormBean("",XmlFile,"T");

	LabelBean = createFormBean(dictFile,XmlFile,"L");
	GridBean = createFormBean("",XmlFile,"G");
	//create_hidden_fields(XmlFile);
	gridbox1 = new dhtmlXGridObject('gridbox1');
	gridbox1.setImagePath("../../images/");
	gridbox1.setHeader(GridBean["0*0"]);
	gridbox1.setInitWidths("0,0,180,450,130,0,0");
	gridbox1.setColAlign("left,left,left,left,left,left,left");
	gridbox1.setColTypes("ro,ro,ro,ro,ro,ro,ro");
	gridbox1.setOnEditCellHandler(doOnCellEdit);
	//gridbox1.setOnRowSelectHandler(doOnRowSelected);
	gridbox1.init();
	
	gridbox2=new dhtmlXGridObject('gridbox2');
	gridbox2.setImagePath("../../images/");
	gridbox2.setHeader(GridBean["1*1"]);
	gridbox2.setInitWidths("0,0,180,450,130,0,0");
	gridbox2.setColAlign("left,left,left,left,left,left,left");
	gridbox2.setColTypes("ro,ro,ro,ro,ro,ro,ro");
	gridbox2.setOnEditCellHandler(doOnCellEdit);
	//gridbox1.setOnRowSelectHandler(doOnRowSelected);
	gridbox2.init();
	document.getElementById('day_end_date').readOnly=true;
	document.getElementById('day_begin_date').readOnly=true;
	//baseurl=document.URL;
	//var p = baseurl.lastIndexOf("/");
	//baseurl = baseurl.substr(0,p+1);  
	module=document.getElementById('clh_module').value;
	//exeQryFlag = 0;
	executeQuery(module,BeanArray[0],"nill","jsplib/loadData.jsp","n","GEN");
	//alert(getResultData);

	if(getResultData=="" || getResultData.indexOf('Exception')!=-1)
	  {
		  executeQuery(module,BeanArray[0],"clh_date","jsplib/loadData.jsp","n","GEN");
		  //alert(getResultData);
		  if(getResultData!="")
		    document.getElementById('day_end_date').value=getResultData;
		  else
		    return;
		  //copyFromValueHeader(BeanArray[0]);
	  }
	//exeQryFlag = 1;
	executeQuery(document.getElementById('day_end_date').value,BeanArray[0],"day_end_date","jsplib/loadData.jsp","n","GEN");
	//alert(getResultData);
	if(getResultData=="")
	  return;
	else
	  document.getElementById('day_begin_date').value=getResultData;	
	//day end
	ajax_procedure(document.getElementById('day_end_date').value,'E');
	executeQuery(document.getElementById('day_end_date').value+"~"+module,BeanArray[1],"nill","jsplib/loadData.jsp","n","GEN");
	executeQuery(document.getElementById('day_end_date').value+"~"+module,BeanArray[2],"nill","jsplib/loadData.jsp","n","GEN");
	//exeQryFlag = 2;
	gridButtonVisible(false);
	document.forms[0].Save.style.display = 'none';
	document.getElementById('Button_Day_Begin').focus();
	create_hidden_fields(XmlFile);
	setFormTitle("Day Begin - Day End");
}
function execute (res)
{
	//alert(res);
	var xmlnm=trim(res)+"#";
	getResult = trim(res);
	var xmlnm = xmlnm.split("#");// 
	getResultData = xmlnm[1];
	if (xmlnm[1].indexOf(bean[0])!= -1)	
	{
		SetVal(FormObj,xmlnm[1],null);
		//xmlFileArray[0]=resOutput[1];
		copyFromValueHeader(BeanArray[0]);
	}
	else if(xmlnm[1].indexOf(bean[1])!= -1)	
	{
		SetVal(FormObj,xmlnm[1],gridbox1);
	}
	else if(xmlnm[1].indexOf(bean[2])!= -1)	
	{
		SetVal(FormObj,xmlnm[1],gridbox2);
	}
}

function mySave_fun()
{
	var str1 ="";
	var str2="";
	var dayBegDt = document.getElementById('day_begin_date').value;
	var dayEndDt = document.getElementById('day_end_date').value;
	var do_not_begin=0;
	if(gridbox2.getRowsNum()==0)
	{
		if(showAlert("10074^","","",2))
		   do_not_begin=-1;
		 else
		   return;
	}
	for(var i=0;i<gridbox2.getRowsNum();i++)
		{
			if(gridbox2.cells(gridbox2.getRowId(i),getColumnNo(gridbox2,"notallow")).getValue()=="Yes")
			   {
			       do_not_begin=1;
				   break;
			   }
		}
		if(do_not_begin==1)
		{
			showAlert("10073^","","",1);
			return;
		}
		else if(do_not_begin==0)
		{
			if(showAlert("10075^","","",2))
			   do_not_begin=0;
			else
			  return;
		}
		// to insert new date to table
		exeQryFlag=0;
		ajax_procedure(document.getElementById('day_begin_date').value,'B');
		document.getElementById('clh_date').value = document.getElementById('day_begin_date').value;
		document.getElementById('clh_daybgnsts').value = 'Y';
		document.getElementById('clh_dayendsts').value = 'N';
		//var asd=getDB_user_password_path();
		//asd=asd.split('~')[2];
		abcd();
		enableAll(FormObj);
		//alert(xmlFileArray[0]);
		//deleteXml(xmlFileArray);
		//day begin
		showAlert("2510^","","",1);
		document.getElementById('Button_Day_Begin').disabled=true;
		location.replace("../../jsplib/erplogin.jsp");
	//}
}
function ajax_procedure(entry_date,flag)
{
	var url=document.URL;
	
	entry_date=entry_date.replace('/','-');
	entry_date=entry_date.replace('/','-');
	entry_date=entry_date.replace('/','-');
	url = url.substring(0,url.indexOf("ERP")+3)+"/jsplib/Day_Begin_End.jsp?entry_date="+entry_date+"&flag="+flag+"&module="+module;
	//alert(url);
	if (window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = processReqChange123;
		req.open("GET", url, true);
		req.send(null);
	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange = processReqChange123;
			req.open("GET", url, false);
			req.send(null);
		}
	}
}
function processReqChange123()
{
	// only if req shows "complete"
	if (req.readyState == 4)
	{
		// only if "OK"
		if (req.status == 200)
		{
			var res = req.responseText;
			//alert('res'+res);
			if(res.indexOf("Success")!=-1)
			{
				//Success
				
			}
			
		}
	}
}
function abcd()
{
	var url=document.URL;
	var e_date=document.getElementById("day_end_date").value;
	e_date=e_date.replace('/','-');
	e_date=e_date.replace('/','-');
	e_date=e_date.replace('/','-');
	url = url.substring(0,url.indexOf("ERP")+3)+"/jsplib/Update_CurAFI_Year.jsp?entry_date="+e_date+"&module="+module;
    //alert(url);
	if (window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = processReqChange12345;
		req.open("GET", url, true);
		req.send(null);
	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange = processReqChange12345;
			req.open("GET", url, false);
			req.send(null);
		}
	}
}
function processReqChange12345()
{
	// only if req shows "complete"
	if (req.readyState == 4)
	{
		// only if "OK"
		if (req.status == 200)
		{
			var res = req.responseText;
			//alert('res'+res);
			if(res.indexOf("Success")!=-1)
			{
				//Success
				
			}
			
		}
	}
}
function myKeyListener(e,key)
{
	return "";
}