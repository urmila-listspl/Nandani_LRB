// JavaScript Document
var BeanArray = "";						// complete table, fields, properties
var GridBean = "";						// grid ids & grid lables					
var LabelBean = "";						// form lable of the lablesfields
var FormObj = "";
var XmlFile = "";
var gridbox="";
var dictFile;
var Flag = -1;
var fieldObj;
var validFlag = 0;
var getResultData;
var module;
function doOnLoad()
{
	FormObj = document.getElementById('user_spalert_gen');		// to set the form object to call set val
	XmlFile = "../../config/GEN/user_spalert_gen.xml";
	dictFile = "../../config/english_DICT.xml";	
	BeanArray = createFormBean("",XmlFile,"T");
	GridBean = createFormBean("",XmlFile,"G");
	LabelBean = createFormBean(dictFile,XmlFile,"L");
    
    gridbox = new dhtmlXGridObject('gridbox');
	gridbox.setImagePath("../../images/");
	gridbox.setHeader(GridBean["0*0"]);
	gridbox.setInitWidths("0,100,100,100,250,100,100,100,100,100,100,0,100,0,0");
	gridbox.setColAlign("left,left,left,left,left,left,right,right,right,left,left,left,right,left,center");
	gridbox.setColTypes("ro,ro,ro,ro,ro,ro,ro,ro,ro,ro,coro,coro,ed,ro,ro");
	gridbox.setOnEditCellHandler(doOnCellEdit);
	var cfl_combobox=gridbox.getCombo(10);
		cfl_combobox.put("Y","Yes");
		cfl_combobox.put("N","No");
	var c_combobox=gridbox.getCombo(11);
		c_combobox.put("Y","Yes");
		c_combobox.put("N","No");	
	gridbox.init();
	exeQryFlag=1;
	fieldObj = document.getElementById('entry_date');
	document.getElementById('entry_date').value=document.getElementById('entrydate').value;
	module=document.getElementById('module').value;
	create_hidden_fields(XmlFile);
	copyFromValueHeader(BeanArray[0]);
	setFormTitle('Interest Calculation');
	fieldObj.focus();
}
function callCurrentObject(curObj)
{
     getcurfld(curObj);
     if(((curObj.id) != (fieldObj.id)) && (validFlag == 1))
     {
          validFieldFlag=1;
		  fieldObj.focus();
		  //fieldObj.select();
     }
	 else
	 {
		  validFieldFlag=0;
	 }
}
function callValidate(Ctrl)
{
	fieldObj = Ctrl;
	validFlag = 0;
	var valid =validate(Ctrl.id,Ctrl.value);
	if(!valid)
	{
		validFlag=1;
	    validFieldFlag=1;
		fieldObj.focus();
		//return;
	}
	else
	{
		if(Ctrl.id.toLowerCase() == "lnu_usrcd" && Ctrl.value!="" )
		{
			executeQuery(Ctrl.value,BeanArray[0],"lnu_usrcd","jsplib/loadData.jsp","n","GEN");
			if(getResultData!="")
			 document.getElementById('user_desc').value=getResultData;
			else
			 return false;
		}
	}
}
function execute(res)
{
	//alert(' res - '+res);
	exe_res=res;
	var xmlnm=trim(res)+"#";
	getResult = trim(res);
	var xmlnm = xmlnm.split("#");
	getResultData = xmlnm[1];
	if((xmlnm[1].toUpperCase()).indexOf("EXCEPTION")!=-1)
		{
			if(Flag==1 || Flag==2 )
			 {
			    getResultData="";
				return;
			 }
			//if(Flag!=9 && Flag!=11 && Flag!=12)
			{
				valStr ="";
				getResultData="";
				validFlag=1;
				validFieldFlag=1;
			    showAlert("3006^","","",1);
			    return false;
			}
		}
	else if (xmlnm[1].indexOf(bean[1])!= -1)	
	{
		SetVal(FormObj,xmlnm[1],gridbox);
	}
	Flag=-1;
}
function fetch_data123()
{
	var e_date=document.getElementById("entry_date").value;
	var user_code=document.getElementById("lnu_usrcd").value;
	if(e_date=="" || user_code=="")
	    return;
	document.getElementById("entry_date").disabled=true;
	document.getElementById("lnu_usrcd").disabled=true;
	if(compareDate(document.getElementById('entrydate').value,e_date)==1) //e_date < daybegin date
	  {
		  executeQuery(document.getElementById("lnu_usrcd").value+"~"+document.getElementById("entry_date").value,BeanArray[1],"nill","jsplib/loadData.jsp","n","GEN");
		  document.getElementById("Save").disabled=true;
		  return;
	  }
	else if(compareDate(e_date,document.getElementById('entrydate').value)==1)//e_date > daybegin date
	{
		showAlert("10080^","","",1);
		//document.getElementById("entry_date").value=document.getElementById('entrydate').value;
		return;
	}
	else if(compareDate(e_date,document.getElementById('entrydate').value)==0)//e_date = daybegin date
	{
		Flag=2;
		executeQuery(document.getElementById("lnu_usrcd").value+"~"+document.getElementById("entry_date").value,BeanArray[0],"entry_date","jsplib/loadData.jsp","n","GEN");
		//alert(getResultData);
		if(getResultData.toUpperCase().indexOf('EXCEPTION')==-1 && getResultData!="")
		{
			if(showAlert("10082^","","",2))
			{
				
			}
			else
			{
				executeQuery(document.getElementById("lnu_usrcd").value+"~"+document.getElementById("entry_date").value,BeanArray[1],"nill","jsplib/loadData.jsp","n","GEN");
				return;
			}
		}
	}
	e_date=e_date.replace('/','-');
	e_date=e_date.replace('/','-');
	e_date=e_date.replace('/','-');
	var url=document.URL;
	url =url.substring(0,url.indexOf("ERP")+3)+"/jsplib/user_sp_alert.jsp?user_code="+user_code+"&module="+module;
	//alert(url);
	if(window.XMLHttpRequest)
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
				//alert('Success');
				executeQuery(document.getElementById("lnu_usrcd").value+"~"+document.getElementById("entry_date").value,BeanArray[1],"nill","jsplib/loadData.jsp","n","GEN");
			}
			
		}
	}
}
function save_fun()
{
	if(showAlert("1501^","","",2))
	{
		var saveID=" Entry Date="+document.getElementById("entry_date").value+" User Code="+document.getElementById("lnu_usrcd").value;
		generate_grid_data(gridbox);
		enableAll(FormObj);
		showAlert("1502^",saveID," ",1);
		location.replace("user_spalert_gen.jsp?module="+module);
	}
}
function preValidation(gridObj,rowno,colno,colnm,colval)
{
	if(colno==4 && colval=="" && rowno==gridObj.getRowsNum() && rowno !=1)
	{
		if(showAlert("3502^","","",2))
		{
				gridObj.deleteSelectedItem();		
				(document.getElementById("Save")).focus();
		}
		else
		{
		return true;
		}
	}
	else
	return true;
}
function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
{
	return true;
}
function myKeyListener(e,key)
{
	return "";
}